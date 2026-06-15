function QuestionCard({
  question,
  selectedAnswer,
  onSelect,
}) {
  return (
    <div className="space-y-4">
      {question.options.map((option) => {
        const isSelected =
          selectedAnswer === option;

        return (
          <button
            key={option}
            onClick={() => onSelect(option)}
            className={`flex w-full items-center justify-between rounded-[26px] border px-5 py-4 text-left transition shadow-sm ${
              isSelected
                ? "border-transparent bg-violet-600 text-white shadow-violet-500/20"
                : "border-slate-200 bg-slate-50 text-slate-900 hover:border-violet-300 hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-violet-500 dark:hover:bg-violet-950"
            }`}
          >
            <span>{option}</span>
            <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${
              isSelected
                ? "border-white bg-white/20"
                : "border-slate-300 bg-white text-slate-500 dark:border-slate-600 dark:bg-slate-950"
            }`}>
              {isSelected ? "✓" : ""}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default QuestionCard;