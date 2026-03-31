"use client";

interface ModeToggleProps {
  mode: "lessons" | "freeplay";
  onModeChange: (mode: "lessons" | "freeplay") => void;
  freePlayUnlocked: boolean;
}

export function ModeToggle({ mode, onModeChange, freePlayUnlocked }: ModeToggleProps) {
  return (
    <div className="flex gap-0.5 rounded-[10px] bg-[#18181b] p-[3px]">
      <button
        onClick={() => onModeChange("lessons")}
        className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
          mode === "lessons" ? "bg-violet-600 text-white" : "text-zinc-500 hover:text-zinc-300"
        }`}
      >
        Lessons
      </button>
      <button
        onClick={() => freePlayUnlocked && onModeChange("freeplay")}
        className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
          mode === "freeplay"
            ? "bg-violet-600 text-white"
            : freePlayUnlocked ? "text-zinc-500 hover:text-zinc-300" : "cursor-not-allowed text-zinc-700"
        }`}
      >
        Free Play
      </button>
    </div>
  );
}
