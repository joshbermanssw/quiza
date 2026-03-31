"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { UserProgress } from "@/types";
import { getProgress, isModuleUnlocked, updateStreak } from "@/lib/store";
import { StatsBar } from "@/components/stats-bar";
import { ModeToggle } from "@/components/mode-toggle";
import { ModuleGrid } from "@/components/module-grid";

export default function HomePage() {
  const router = useRouter();
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [mode, setMode] = useState<"lessons" | "freeplay">("lessons");

  useEffect(() => {
    const p = getProgress();
    setProgress(updateStreak(p));
  }, []);

  if (!progress) return null;

  const freePlayUnlocked = isModuleUnlocked("variables-declarations", progress);

  const handleStartModule = (moduleId: string) => {
    router.push(`/quiz?module=${moduleId}`);
  };

  const handleFreePlay = () => {
    router.push("/quiz?mode=freeplay");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <StatsBar progress={progress} />
      <div className="flex flex-col gap-4 p-4">
        <ModeToggle
          mode={mode}
          onModeChange={(m) => {
            setMode(m);
            if (m === "freeplay") handleFreePlay();
          }}
          freePlayUnlocked={freePlayUnlocked}
        />
        {mode === "lessons" && (
          <ModuleGrid progress={progress} onStartModule={handleStartModule} />
        )}
      </div>
    </div>
  );
}
