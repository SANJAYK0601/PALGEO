import { useState } from "react";
import { Sparkles } from "lucide-react";

type Stats = {
  totalStaff: number;
  todayPresent: number;
  totalAbsent: number;
  totalTasks: number;
  completedTasks: number;
  incompleteTasks: number;
};

export default function AIInsights({ stats }: { stats: Stats }) {
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState("");

  const generateInsights = async () => {
    try {
      setLoading(true);
      setInsight("");

      const res = await fetch("/api/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stats }),
      });

      const data = await res.json();
      setInsight(data.insight);
    } catch {
      setInsight("⚠️ Unable to generate AI insights right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-indigo-600 text-white rounded-xl shadow-sm p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="flex items-center gap-2 font-semibold">
          <Sparkles className="w-5 h-5" />
          AI Analysis Insights
        </h3>

        <button
          onClick={generateInsights}
          disabled={loading}
          className="bg-white text-indigo-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 disabled:opacity-60"
        >
          {loading ? "Analyzing..." : "Generate"}
        </button>
      </div>

      {insight ? (
        <div className="bg-white/10 rounded-lg p-4 whitespace-pre-wrap text-sm">
          {insight}
        </div>
      ) : (
        <p className="text-white/70 text-sm">
          Click “Generate” to receive AI-powered HR insights.
        </p>
      )}
    </section>
  );
}

