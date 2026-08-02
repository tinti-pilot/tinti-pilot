const STEP_LABELS = ["Üdvözlés", "Design", "Céges adatok", "Képek", "Összegzés"];

export default function StepIndicator({ step }: { step: number }) {
  return (
    <ol className="mx-auto flex max-w-3xl items-center justify-between px-6 pt-10 text-xs sm:text-sm">
      {STEP_LABELS.map((label, i) => {
        const isActive = i === step;
        const isDone = i < step;
        return (
          <li key={label} className="flex flex-1 flex-col items-center">
            <div className="flex w-full items-center">
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-semibold ${
                  isDone
                    ? "bg-indigo-600 text-white"
                    : isActive
                    ? "border-2 border-indigo-600 text-indigo-600"
                    : "border-2 border-slate-300 text-slate-400"
                }`}
              >
                {isDone ? "✓" : i + 1}
              </div>
              {i < STEP_LABELS.length - 1 && (
                <div className={`mx-1 h-0.5 flex-1 ${isDone ? "bg-indigo-600" : "bg-slate-200"}`} />
              )}
            </div>
            <span className={`mt-2 hidden text-center sm:block ${isActive ? "font-semibold text-slate-900" : "text-slate-400"}`}>
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
