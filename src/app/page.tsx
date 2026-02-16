"use client";

import { useEffect, useState } from "react";

type Item = {
  id: number;
  task: string;
  owner: string;
  due_date: string;
  done: boolean;
};

type Transcript = {
  id: number;
  text: string;
};

export default function Home() {
  const [transcript, setTranscript] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [history, setHistory] = useState<Transcript[]>([]);
  const [loading, setLoading] = useState(false);

  // 🔹 Load transcript history
  const loadHistory = async () => {
    const res = await fetch("/api/history");
    const data = await res.json();
    setHistory(data.transcripts || []);
  };

  useEffect(() => {
    loadHistory();
  }, []);

  // 🔹 Extract action items
  const extractItems = async () => {
    if (!transcript.trim()) return;

    setLoading(true);

    const res = await fetch("/api/extract", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transcript }),
    });

    const data = await res.json();
    setItems(data.items || []);
    setLoading(false);

    // refresh history after extraction
    await loadHistory();
  };

  // 🔹 Mark done
  const markDone = async (id: number) => {
    await fetch(`/api/items/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ done: true }),
    });

    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, done: true } : i))
    );
  };

  // 🔹 Delete item
  const deleteItem = async (id: number) => {
    await fetch(`/api/items/${id}`, { method: "DELETE" });

    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">Meeting Action Items Tracker</h1>

        {/* Transcript input */}
        <textarea
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Paste meeting transcript..."
          className="w-full h-40 p-3 bg-black border border-gray-600 rounded"
        />

        {/* Extract button */}
        <button
          onClick={extractItems}
          disabled={loading}
          className="bg-white text-black px-4 py-2 rounded font-medium disabled:opacity-50"
        >
          {loading ? "Extracting..." : "Extract Action Items"}
        </button>

        {/* Items list */}
        <div className="space-y-3">
          {items.map((i) => (
            <div
              key={i.id}
              className={`border p-4 rounded space-y-1 ${
                i.done ? "opacity-50 line-through" : ""
              }`}
            >
              <p>
                <b>Task:</b> {i.task}
              </p>
              <p>
                <b>Owner:</b> {i.owner || "—"}
              </p>
              <p>
                <b>Due:</b> {i.due_date || "—"}
              </p>

              {/* Buttons */}
              <div className="flex gap-2 pt-2">
                {!i.done && (
                  <button
                    onClick={() => markDone(i.id)}
                    className="text-sm bg-green-600 px-2 py-1 rounded"
                  >
                    Done
                  </button>
                )}

                <button
                  onClick={() => deleteItem(i.id)}
                  className="text-sm bg-red-600 px-2 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {/* Empty state */}
          {items.length === 0 && !loading && (
            <p className="text-gray-400">No action items yet.</p>
          )}
        </div>

        {/* Transcript History */}
        <div className="pt-6">
          <h2 className="text-xl font-semibold mb-2">Last 5 Transcripts</h2>

          <div className="space-y-2">
            {history.map((t) => (
              <div
                key={t.id}
                className="border border-gray-700 p-2 rounded text-sm text-gray-300"
              >
                {t.text.slice(0, 120)}
                {t.text.length > 120 && "..."}
              </div>
            ))}

            {history.length === 0 && (
              <p className="text-gray-500 text-sm">No history yet.</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
