import { selectQuestions, calculateSessionXp } from "@/lib/quiz-engine";
import { Question, UserProgress } from "@/types";
import { getDefaultProgress } from "@/lib/store";

const makeQuestion = (id: string, module: string, difficulty: 1 | 2 | 3): Question => ({
  id,
  module,
  difficulty,
  question: `Question ${id}`,
  options: ["A", "B", "C", "D"],
  correct: 0,
  explanation: "Explanation",
});

const basicQuestions: Question[] = [
  ...Array.from({ length: 20 }, (_, i) => makeQuestion(`bt-${i}`, "basic-types", 1)),
  ...Array.from({ length: 20 }, (_, i) => makeQuestion(`bt-${i + 20}`, "basic-types", 2)),
  ...Array.from({ length: 20 }, (_, i) => makeQuestion(`bt-${i + 40}`, "basic-types", 3)),
];

// Mock localStorage for store imports
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => { store[key] = value; },
    removeItem: (key: string) => { delete store[key]; },
    clear: () => { store = {}; },
  };
})();
Object.defineProperty(globalThis, "localStorage", { value: localStorageMock });

describe("quiz-engine", () => {
  test("selectQuestions returns QUESTIONS_PER_SESSION questions", () => {
    const progress = getDefaultProgress();
    const selected = selectQuestions("basic-types", basicQuestions, progress);
    expect(selected).toHaveLength(10);
  });

  test("selectQuestions orders by difficulty", () => {
    const progress = getDefaultProgress();
    const selected = selectQuestions("basic-types", basicQuestions, progress);
    for (let i = 1; i < selected.length; i++) {
      expect(selected[i].difficulty).toBeGreaterThanOrEqual(selected[i - 1].difficulty);
    }
  });

  test("selectQuestions avoids already-completed questions", () => {
    const progress = getDefaultProgress();
    progress.modules["basic-types"] = {
      completedQuestions: Array.from({ length: 15 }, (_, i) => `bt-${i}`),
      totalAttempted: 15,
      totalCorrect: 15,
      bestSessionStreak: 10,
    };
    const selected = selectQuestions("basic-types", basicQuestions, progress);
    const completedIds = new Set(progress.modules["basic-types"].completedQuestions);
    const overlap = selected.filter((q) => completedIds.has(q.id));
    expect(overlap).toHaveLength(0);
  });

  test("calculateSessionXp with no streak bonus", () => {
    expect(calculateSessionXp(3, 2)).toBe(30);
  });

  test("calculateSessionXp with streak bonus", () => {
    // 6 correct * 10 = 60, streak of 6 >= 5 threshold, bonus = (6-5+1)*5 = 10
    expect(calculateSessionXp(6, 6)).toBe(70);
  });

  test("calculateSessionXp with long streak", () => {
    // 8 correct * 10 = 80, streak of 8 >= 5 threshold, bonus = (8-5+1)*5 = 20
    expect(calculateSessionXp(8, 8)).toBe(100);
  });
});
