"use client";

import { Question } from "@/types";

interface QuizCardProps {
  question: Question;
  selectedOption: number | null;
  isRevealed: boolean;
  onSelectOption: (index: number) => void;
}

export function QuizCard({ question, selectedOption, isRevealed, onSelectOption }: QuizCardProps) {
  const getOptionStyle = (index: number) => {
    if (!isRevealed) {
      return index === selectedOption
        ? "border-violet-600 bg-[#18181b]"
        : "border-[#27272a] bg-[#18181b] hover:border-[#3f3f46]";
    }
    if (index === question.correct) return "border-green-500 bg-green-500/10";
    if (index === selectedOption) return "border-red-500 bg-red-500/10";
    return "border-[#27272a] bg-[#18181b] opacity-50";
  };

  const getLetterStyle = (index: number) => {
    if (!isRevealed) {
      return index === selectedOption
        ? "bg-violet-600 text-white"
        : "bg-[#27272a] text-zinc-500";
    }
    if (index === question.correct) return "bg-green-500 text-white";
    if (index === selectedOption) return "bg-red-500 text-white";
    return "bg-[#27272a] text-zinc-500";
  };

  const letters = ["A", "B", "C", "D"];

  return (
    <div>
      <h2 className="mb-4 text-base font-semibold leading-relaxed">
        {question.question}
      </h2>

      {question.code && (
        <div className="mb-5 overflow-x-auto rounded-xl border border-[#27272a] bg-[#18181b] p-4">
          <pre className="font-mono text-sm leading-relaxed text-sky-400">
            <code>{question.code}</code>
          </pre>
        </div>
      )}

      <div className="flex flex-col gap-3">
        {question.options.map((option, i) => (
          <button
            key={i}
            onClick={() => !isRevealed && onSelectOption(i)}
            disabled={isRevealed}
            className={`flex items-center gap-3 rounded-xl border-2 p-3.5 text-left transition-all ${getOptionStyle(i)}`}
          >
            <div
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${getLetterStyle(i)}`}
            >
              {letters[i]}
            </div>
            <span className="text-sm">{option}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
