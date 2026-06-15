import { useMemo } from "react";

function Results({
  score,
  totalQuestions,
  totalTime,
  bestScore,
  newRecord,
  restart,
}) {
  const percentage =
    useMemo(() => {
      return (
        (score /
          totalQuestions) *
        100
      ).toFixed(0);
    }, [score, totalQuestions]);

  return (
    <div className="mx-auto w-full rounded-[32px] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950 dark:shadow-slate-950/30">
      <div className="mb-5 rounded-3xl bg-violet-600 px-5 py-5 text-white shadow-lg shadow-violet-500/20">
        <p className="text-sm uppercase tracking-[0.3em] text-violet-200">
          Quiz Completed
        </p>
        <h1 className="mt-3 text-3xl font-semibold">
          Great job!
        </h1>
      </div>

      <div className="space-y-3 text-slate-700 dark:text-slate-200">
        <div className="flex items-center justify-between rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
          <span>Score</span>
          <span className="font-semibold">{score}/{totalQuestions}</span>
        </div>
        <div className="flex items-center justify-between rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
          <span>Percentage</span>
          <span className="font-semibold">{percentage}%</span>
        </div>
        <div className="flex items-center justify-between rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
          <span>Time taken</span>
          <span className="font-semibold">{totalTime}s</span>
        </div>
        <div className="flex items-center justify-between rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
          <span>Best score</span>
          <span className="font-semibold">{bestScore}/{totalQuestions}</span>
        </div>
      </div>

      {newRecord && (
        <p className="mt-4 rounded-3xl bg-emerald-100 px-4 py-3 text-sm font-semibold text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200">
          🎉 New High Score!
        </p>
      )}

      <button
        onClick={restart}
        className="mt-6 w-full rounded-3xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:opacity-95"
      >
        Restart Quiz
      </button>
    </div>
  );
}

export default Results;