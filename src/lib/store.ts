import { UserProgress, ModuleProgress } from "@/types";
import { MODULES, UNLOCK_ACCURACY_THRESHOLD, UNLOCK_COMPLETION_THRESHOLD } from "./constants";

const STORAGE_KEY = "quiza-progress";

export function getDefaultProgress(): UserProgress {
  return {
    modules: {},
    totalXp: 0,
    currentStreak: 0,
    lastActiveDate: "",
  };
}

export function getProgress(): UserProgress {
  if (typeof localStorage === "undefined") return getDefaultProgress();
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return getDefaultProgress();
  try {
    return JSON.parse(raw) as UserProgress;
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function getModuleProgress(moduleId: string, progress: UserProgress): ModuleProgress {
  return progress.modules[moduleId] ?? {
    completedQuestions: [],
    totalAttempted: 0,
    totalCorrect: 0,
    bestSessionStreak: 0,
  };
}

export function getModuleAccuracy(moduleId: string, progress: UserProgress): number {
  const mod = getModuleProgress(moduleId, progress);
  if (mod.totalAttempted === 0) return 0;
  return mod.totalCorrect / mod.totalAttempted;
}

export function isModuleUnlocked(moduleId: string, progress: UserProgress): boolean {
  const moduleDef = MODULES.find((m) => m.id === moduleId);
  if (!moduleDef) return false;
  if (moduleDef.order === 1) return true;

  const prevModule = MODULES.find((m) => m.order === moduleDef.order - 1);
  if (!prevModule) return false;

  const prevProgress = getModuleProgress(prevModule.id, progress);
  const accuracy = prevProgress.totalAttempted > 0
    ? prevProgress.totalCorrect / prevProgress.totalAttempted
    : 0;
  const completionRatio = prevProgress.completedQuestions.length / prevModule.totalQuestions;

  return accuracy >= UNLOCK_ACCURACY_THRESHOLD && completionRatio >= UNLOCK_COMPLETION_THRESHOLD;
}

export function updateStreak(progress: UserProgress): UserProgress {
  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

  if (progress.lastActiveDate === today) return progress;

  return {
    ...progress,
    currentStreak: progress.lastActiveDate === yesterday ? progress.currentStreak + 1 : 1,
    lastActiveDate: today,
  };
}
