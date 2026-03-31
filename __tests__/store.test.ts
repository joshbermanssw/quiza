import { getProgress, saveProgress, getDefaultProgress, isModuleUnlocked, getModuleAccuracy } from "@/lib/store";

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

beforeEach(() => localStorage.clear());

describe("store", () => {
  test("getDefaultProgress returns empty state", () => {
    const progress = getDefaultProgress();
    expect(progress.totalXp).toBe(0);
    expect(progress.currentStreak).toBe(0);
    expect(progress.lastActiveDate).toBe("");
    expect(Object.keys(progress.modules)).toHaveLength(0);
  });

  test("saveProgress and getProgress round-trip", () => {
    const progress = getDefaultProgress();
    progress.totalXp = 100;
    saveProgress(progress);
    const loaded = getProgress();
    expect(loaded.totalXp).toBe(100);
  });

  test("first module is always unlocked", () => {
    const progress = getDefaultProgress();
    expect(isModuleUnlocked("basic-types", progress)).toBe(true);
  });

  test("second module locked when first not complete", () => {
    const progress = getDefaultProgress();
    expect(isModuleUnlocked("variables-declarations", progress)).toBe(false);
  });

  test("second module unlocked when first meets thresholds", () => {
    const progress = getDefaultProgress();
    progress.modules["basic-types"] = {
      completedQuestions: Array.from({ length: 50 }, (_, i) => `basic-types-${i}`),
      totalAttempted: 55,
      totalCorrect: 50,
      bestSessionStreak: 8,
    };
    expect(isModuleUnlocked("variables-declarations", progress)).toBe(true);
  });

  test("getModuleAccuracy returns 0 when no attempts", () => {
    const progress = getDefaultProgress();
    expect(getModuleAccuracy("basic-types", progress)).toBe(0);
  });

  test("getModuleAccuracy calculates correctly", () => {
    const progress = getDefaultProgress();
    progress.modules["basic-types"] = {
      completedQuestions: [],
      totalAttempted: 10,
      totalCorrect: 7,
      bestSessionStreak: 3,
    };
    expect(getModuleAccuracy("basic-types", progress)).toBeCloseTo(0.7);
  });
});
