"use client";

import { ModuleDefinition, ModuleProgress } from "@/types";
import { ProgressRing } from "./progress-ring";

interface ModuleCardProps {
  module: ModuleDefinition;
  progress: ModuleProgress;
  isUnlocked: boolean;
  isCurrent: boolean;
  onStart: () => void;
}

export function ModuleCard({ module, progress, isUnlocked, isCurrent, onStart }: ModuleCardProps) {
  const completionRatio = progress.completedQuestions.length / module.totalQuestions;
  const isComplete = completionRatio >= 1;

  if (!isUnlocked) {
    return (
      <div className="flex items-center gap-4 rounded-[14px] border border-[#27272a] bg-[#18181b] p-4 opacity-50">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#27272a] text-lg text-zinc-500">
          🔒
        </div>
        <div className="flex-1">
          <div className="text-sm font-semibold text-zinc-500">{module.name}</div>
          <div className="text-xs text-zinc-600">{module.totalQuestions} questions</div>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={onStart}
      className={`flex w-full items-center gap-4 rounded-[14px] border-2 bg-[#18181b] p-4 text-left transition-colors ${
        isCurrent ? "border-violet-600" : "border-[#27272a] hover:border-[#3f3f46]"
      }`}
    >
      <div className="relative flex h-11 w-11 items-center justify-center">
        {isComplete ? (
          <div className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-green-500 text-lg">
            ✅
          </div>
        ) : (
          <>
            <ProgressRing progress={completionRatio} />
            <span className="absolute text-[10px] font-bold text-violet-400">
              {Math.round(completionRatio * 100)}%
            </span>
          </>
        )}
      </div>
      <div className="flex-1">
        <div className="text-sm font-semibold text-white">{module.name}</div>
        <div className={`text-xs ${isCurrent ? "text-violet-400" : "text-zinc-500"}`}>
          {progress.completedQuestions.length}/{module.totalQuestions} questions
        </div>
      </div>
      {isCurrent && (
        <span className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white">
          Continue
        </span>
      )}
    </button>
  );
}
