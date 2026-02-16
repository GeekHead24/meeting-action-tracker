import { NextResponse } from "next/server";
import OpenAI from "openai";
import { supabase } from "../../../lib/supabase";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { transcript } = await req.json();

    // 1️⃣ Validate input
    if (!transcript || transcript.trim().length === 0) {
      return NextResponse.json(
        { error: "Transcript required" },
        { status: 400 }
      );
    }

    // 2️⃣ Save transcript in DB
    const { data: transcriptData, error: transcriptError } = await supabase
      .from("transcripts")
      .insert({ text: transcript })
      .select()
      .single();

    if (transcriptError) throw transcriptError;

    // 3️ Call OpenAI with strict JSON output
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            'Extract action items from the meeting transcript. Return JSON in this format: { "items": [ { "task": string, "owner": string, "due_date": string } ] }',
        },
        { role: "user", content: transcript },
      ],
    });

    const parsed = JSON.parse(
      completion.choices[0].message.content || "{}"
    );

    const items = parsed.items || [];

    // 4️Prepare rows for DB
    const rows = items.map((i: any) => ({
      transcript_id: transcriptData.id,
      task: i.task,
      owner: i.owner || "",
      due_date: i.due_date || "",
      done: false,
    }));

    let insertedItems: any[] = [];

    if (rows.length > 0) {
      const { data, error } = await supabase
        .from("action_items")
        .insert(rows)
        .select(); 

      if (error) throw error;

      insertedItems = data || [];
    }

    // 6️⃣ Send items back to frontend
    return NextResponse.json({ items: insertedItems });
  } catch (err: any) {
    console.error("EXTRACT ERROR:", err);

    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
