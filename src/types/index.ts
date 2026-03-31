export interface Question {
  id: string;
  module: string;
  difficulty: 1 | 2 | 3;
  question: string;
  code?: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface ModuleDefinition {
  id: string;
  name: string;
  description: string;
  order: number;
  totalQuestions: number;
}

export interface ModuleProgress {
  completedQuestions: string[];
  totalAttempted: number;
  totalCorrect: number;
  bestSessionStreak: number;
}

export interface UserProgress {
  modules: Record<string, ModuleProgress>;
  totalXp: number;
  currentStreak: number;
  lastActiveDate: string;
}

export interface SessionState {
  moduleId: string | null;
  questions: Question[];
  currentIndex: number;
  answers: (number | null)[];
  sessionCorrect: number;
  sessionXp: number;
  sessionStreak: number;
  isComplete: boolean;
}
