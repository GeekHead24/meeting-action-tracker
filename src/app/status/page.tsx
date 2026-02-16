import { supabase } from "../../lib/supabase";

async function checkDatabase() {
  try {
    const { error } = await supabase
      .from("transcripts")
      .select("id")
      .limit(1);

    return !error;
  } catch {
    return false;
  }
}

async function checkLLM() {
  return !!process.env.OPENAI_API_KEY;
}

export default async function StatusPage() {
  const dbOk = await checkDatabase();
  const llmOk = await checkLLM();

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="max-w-xl mx-auto space-y-4">
        <h1 className="text-3xl font-bold">System Status</h1>

        <div className="border p-4 rounded space-y-2">
          <p>Backend: ✅ Running</p>
          <p>Database: {dbOk ? "✅ Connected" : "❌ Not reachable"}</p>
          <p>LLM: {llmOk ? "✅ Configured" : "❌ Missing key"}</p>
        </div>
      </div>
    </main>
  );
}
