import { Question, UserProgress, SessionState } from "@/types";
import { QUESTIONS_PER_SESSION, XP_PER_CORRECT, XP_STREAK_BONUS, STREAK_BONUS_THRESHOLD, MODULES } from "./constants";
import { getModuleProgress, getModuleAccuracy } from "./store";

export function selectQuestions(
  moduleId: string,
  allQuestions: Question[],
  progress: UserProgress
): Question[] {
  const moduleQuestions = allQuestions.filter((q) => q.module === moduleId);
  const completed = new Set(getModuleProgress(moduleId, progress).completedQuestions);
  const remaining = moduleQuestions.filter((q) => !completed.has(q.id));

  const pool = remaining.length >= QUESTIONS_PER_SESSION
    ? remaining
    : [...remaining, ...moduleQuestions.filter((q) => completed.has(q.id))];

  const shuffled = pool
    .map((q) => ({ q, sort: q.difficulty * 1000 + Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ q }) => q);

  return shuffled.slice(0, QUESTIONS_PER_SESSION);
}

export function buildFreePlayQuestions(
  allQuestions: Question[],
  progress: UserProgress
): Question[] {
  const unlockedModules = MODULES.filter((m) => {
    if (m.order === 1) return true;
    const prevModule = MODULES.find((mm) => mm.order === m.order - 1);
    if (!prevModule) return false;
    const prev = getModuleProgress(prevModule.id, progress);
    const accuracy = prev.totalAttempted > 0 ? prev.totalCorrect / prev.totalAttempted : 0;
    const completion = prev.completedQuestions.length / prevModule.totalQuestions;
    return accuracy >= 0.7 && completion >= 0.8;
  });

  const weights = unlockedModules.map((m) => ({
    moduleId: m.id,
    weight: Math.max(0.1, 1 - getModuleAccuracy(m.id, progress)),
  }));

  const totalWeight = weights.reduce((sum, w) => sum + w.weight, 0);
  const questions: Question[] = [];

  for (const w of weights) {
    const count = Math.max(1, Math.round((w.weight / totalWeight) * QUESTIONS_PER_SESSION));
    const moduleQs = allQuestions.filter((q) => q.module === w.moduleId);
    const shuffled = moduleQs.sort(() => Math.random() - 0.5);
    questions.push(...shuffled.slice(0, count));
  }

  return questions.sort(() => Math.random() - 0.5).slice(0, QUESTIONS_PER_SESSION);
}

export function calculateSessionXp(totalCorrect: number, longestStreak: number): number {
  let xp = totalCorrect * XP_PER_CORRECT;
  if (longestStreak >= STREAK_BONUS_THRESHOLD) {
    const bonusCount = longestStreak - STREAK_BONUS_THRESHOLD + 1;
    xp += bonusCount * XP_STREAK_BONUS;
  }
  return xp;
}

export function createSession(
  moduleId: string | null,
  questions: Question[]
): SessionState {
  return {
    moduleId,
    questions,
    currentIndex: 0,
    answers: new Array(questions.length).fill(null),
    sessionCorrect: 0,
    sessionXp: 0,
    sessionStreak: 0,
    isComplete: false,
  };
}
