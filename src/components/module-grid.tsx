"use client";

import { UserProgress } from "@/types";
import { MODULES } from "@/lib/constants";
import { getModuleProgress, isModuleUnlocked } from "@/lib/store";
import { ModuleCard } from "./module-card";

interface ModuleGridProps {
  progress: UserProgress;
  onStartModule: (moduleId: string) => void;
}

export function ModuleGrid({ progress, onStartModule }: ModuleGridProps) {
  const currentModuleId = MODULES.find((m) => {
    const unlocked = isModuleUnlocked(m.id, progress);
    const mp = getModuleProgress(m.id, progress);
    return unlocked && mp.completedQuestions.length < m.totalQuestions;
  })?.id;

  return (
    <div className="flex flex-col gap-3">
      {MODULES.map((mod) => (
        <ModuleCard
          key={mod.id}
          module={mod}
          progress={getModuleProgress(mod.id, progress)}
          isUnlocked={isModuleUnlocked(mod.id, progress)}
          isCurrent={mod.id === currentModuleId}
          onStart={() => onStartModule(mod.id)}
        />
      ))}
    </div>
  );
}
