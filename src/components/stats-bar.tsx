"use client";

import { UserProgress } from "@/types";

interface StatsBarProps {
  progress: UserProgress;
}

export function StatsBar({ progress }: StatsBarProps) {
  const totalAttempted = Object.values(progress.modules).reduce(
    (sum, m) => sum + m.totalAttempted,
    0
  );
  const totalCorrect = Object.values(progress.modules).reduce(
    (sum, m) => sum + m.totalCorrect,
    0
  );
  const accuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

  return (
    <header className="sticky top-0 z-50 border-b border-[#27272a] bg-[#18181b] px-4 py-3">
      <div className="flex items-center justify-between">
        <span className="text-xl font-bold">quiza</span>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <span className="text-base">🔥</span>
            <span className="text-sm font-semibold text-amber-400">
              {progress.currentStreak}
            </span>
          </div>
          <span className="text-sm font-semibold text-violet-400">
            {progress.totalXp.toLocaleString()} XP
          </span>
          <span className="text-xs text-zinc-500">{accuracy}%</span>
        </div>
      </div>
    </header>
  );
}
