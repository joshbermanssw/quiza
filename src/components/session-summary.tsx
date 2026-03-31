"use client";

interface SessionSummaryProps {
  totalQuestions: number;
  correctAnswers: number;
  xpEarned: number;
  streak: number;
  onContinue: () => void;
}

export function SessionSummary({
  totalQuestions,
  correctAnswers,
  xpEarned,
  streak,
  onContinue,
}: SessionSummaryProps) {
  const accuracy = Math.round((correctAnswers / totalQuestions) * 100);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl border border-[#27272a] bg-[#18181b] p-6">
        <h2 className="mb-6 text-center text-xl font-bold">Session Complete!</h2>

        <div className="mb-6 grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-[#09090b] p-4 text-center">
            <div className="text-2xl font-bold text-white">
              {correctAnswers}/{totalQuestions}
            </div>
            <div className="text-xs text-zinc-500">Correct</div>
          </div>
          <div className="rounded-xl bg-[#09090b] p-4 text-center">
            <div className="text-2xl font-bold text-violet-400">+{xpEarned}</div>
            <div className="text-xs text-zinc-500">XP Earned</div>
          </div>
          <div className="rounded-xl bg-[#09090b] p-4 text-center">
            <div className="text-2xl font-bold text-amber-400">{accuracy}%</div>
            <div className="text-xs text-zinc-500">Accuracy</div>
          </div>
          <div className="rounded-xl bg-[#09090b] p-4 text-center">
            <div className="text-2xl font-bold text-green-400">{streak}🔥</div>
            <div className="text-xs text-zinc-500">Best Streak</div>
          </div>
        </div>

        <button
          onClick={onContinue}
          className="w-full rounded-xl bg-violet-600 py-3.5 font-bold text-white transition-colors hover:bg-violet-500"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
