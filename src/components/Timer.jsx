function Timer({ timeLeft }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-700 shadow-sm ring-1 ring-violet-200 dark:bg-violet-900/30 dark:text-violet-200 dark:ring-violet-600/40">
      <span className="h-2.5 w-2.5 rounded-full bg-violet-600 dark:bg-violet-300" />
      Time left: {timeLeft}s
    </div>
  );
}

export default Timer;