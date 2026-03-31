"use client";

interface AnswerFeedbackProps {
  isCorrect: boolean;
  explanation: string;
  xpEarned: number;
  onNext: () => void;
}

export function AnswerFeedback({ isCorrect, explanation, xpEarned, onNext }: AnswerFeedbackProps) {
  return (
    <div
      className={`mt-4 rounded-xl border-2 p-4 ${
        isCorrect
          ? "border-green-500/30 bg-green-500/5"
          : "border-red-500/30 bg-red-500/5"
      }`}
    >
      <div className="mb-2 flex items-center gap-2">
        <span className="text-lg">{isCorrect ? "✓" : "✗"}</span>
        <span
          className={`text-sm font-bold ${isCorrect ? "text-green-400" : "text-red-400"}`}
        >
          {isCorrect ? "Correct!" : "Incorrect"}
        </span>
        {isCorrect && xpEarned > 0 && (
          <span className="ml-auto text-sm font-semibold text-violet-400">
            +{xpEarned} XP
          </span>
        )}
      </div>
      <p className="mb-4 text-sm leading-relaxed text-zinc-400">{explanation}</p>
      <button
        onClick={onNext}
        className="w-full rounded-xl bg-violet-600 py-3 text-sm font-bold text-white transition-colors hover:bg-violet-500"
      >
        Next
      </button>
    </div>
  );
}
