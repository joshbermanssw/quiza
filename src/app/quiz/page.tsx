"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Question, UserProgress, SessionState } from "@/types";
import { getProgress, saveProgress, getModuleProgress, updateStreak } from "@/lib/store";
import { selectQuestions, buildFreePlayQuestions, calculateSessionXp, createSession } from "@/lib/quiz-engine";
import { allQuestions, getQuestionsByModule } from "@/lib/questions";
import { XP_PER_CORRECT, XP_STREAK_BONUS, STREAK_BONUS_THRESHOLD } from "@/lib/constants";
import { QuizCard } from "@/components/quiz-card";
import { AnswerFeedback } from "@/components/answer-feedback";
import { SessionSummary } from "@/components/session-summary";

function QuizContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const moduleId = searchParams.get("module");
  const isFreePlay = searchParams.get("mode") === "freeplay";

  const [session, setSession] = useState<SessionState | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    const p = getProgress();
    setProgress(p);

    let questions: Question[];
    if (isFreePlay) {
      questions = buildFreePlayQuestions(allQuestions, p);
    } else if (moduleId) {
      questions = selectQuestions(moduleId, getQuestionsByModule(moduleId), p);
    } else {
      router.push("/");
      return;
    }

    if (questions.length === 0) {
      router.push("/");
      return;
    }

    setSession(createSession(isFreePlay ? null : moduleId, questions));
  }, [moduleId, isFreePlay, router]);

  const handleCheck = useCallback(() => {
    if (selectedOption === null || !session || !progress) return;
    setIsRevealed(true);

    const question = session.questions[session.currentIndex];
    const isCorrect = selectedOption === question.correct;

    const newStreak = isCorrect ? session.sessionStreak + 1 : 0;
    const xpGain = isCorrect
      ? XP_PER_CORRECT + (newStreak >= STREAK_BONUS_THRESHOLD ? XP_STREAK_BONUS : 0)
      : 0;

    setSession((prev) => {
      if (!prev) return prev;
      const newAnswers = [...prev.answers];
      newAnswers[prev.currentIndex] = selectedOption;
      return {
        ...prev,
        answers: newAnswers,
        sessionCorrect: prev.sessionCorrect + (isCorrect ? 1 : 0),
        sessionXp: prev.sessionXp + xpGain,
        sessionStreak: newStreak,
      };
    });

    const modId = session.moduleId ?? question.module;
    const modProgress = getModuleProgress(modId, progress);
    const updatedModProgress = {
      ...modProgress,
      totalAttempted: modProgress.totalAttempted + 1,
      totalCorrect: modProgress.totalCorrect + (isCorrect ? 1 : 0),
      completedQuestions: isCorrect
        ? [...new Set([...modProgress.completedQuestions, question.id])]
        : modProgress.completedQuestions,
      bestSessionStreak: Math.max(modProgress.bestSessionStreak, isCorrect ? session.sessionStreak + 1 : 0),
    };

    const updatedProgress: UserProgress = {
      ...progress,
      modules: { ...progress.modules, [modId]: updatedModProgress },
      totalXp: progress.totalXp + xpGain,
    };
    const streakUpdated = updateStreak(updatedProgress);
    saveProgress(streakUpdated);
    setProgress(streakUpdated);
  }, [selectedOption, session, progress]);

  const handleNext = useCallback(() => {
    if (!session) return;
    const nextIndex = session.currentIndex + 1;
    if (nextIndex >= session.questions.length) {
      setSession((prev) => prev ? { ...prev, isComplete: true } : prev);
    } else {
      setSession((prev) => prev ? { ...prev, currentIndex: nextIndex } : prev);
    }
    setSelectedOption(null);
    setIsRevealed(false);
  }, [session]);

  if (!session || !progress) return null;

  if (session.isComplete) {
    return (
      <SessionSummary
        totalQuestions={session.questions.length}
        correctAnswers={session.sessionCorrect}
        xpEarned={session.sessionXp}
        streak={session.sessionStreak}
        onContinue={() => router.push("/")}
      />
    );
  }

  const currentQuestion = session.questions[session.currentIndex];
  const progressPercent = ((session.currentIndex) / session.questions.length) * 100;

  return (
    <div className="flex min-h-screen flex-col">
      <div className="sticky top-0 z-50 flex items-center gap-3 border-b border-[#27272a] bg-[#18181b] px-4 py-3">
        <button onClick={() => router.push("/")} className="text-lg text-zinc-500">
          ←
        </button>
        <div className="flex-1">
          <div className="h-2 overflow-hidden rounded-full bg-[#27272a]">
            <div
              className="h-full rounded-full bg-violet-600 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
        <span className="text-xs text-zinc-500">
          {session.currentIndex + 1}/{session.questions.length}
        </span>
      </div>

      <div className="flex-1 p-4">
        <QuizCard
          question={currentQuestion}
          selectedOption={selectedOption}
          isRevealed={isRevealed}
          onSelectOption={setSelectedOption}
        />

        {isRevealed ? (
          <AnswerFeedback
            isCorrect={selectedOption === currentQuestion.correct}
            explanation={currentQuestion.explanation}
            xpEarned={selectedOption === currentQuestion.correct ? XP_PER_CORRECT : 0}
            onNext={handleNext}
          />
        ) : (
          <button
            onClick={handleCheck}
            disabled={selectedOption === null}
            className={`mt-5 w-full rounded-xl py-3.5 text-sm font-bold transition-colors ${
              selectedOption !== null
                ? "bg-violet-600 text-white hover:bg-violet-500"
                : "cursor-not-allowed bg-[#27272a] text-zinc-600"
            }`}
          >
            Check Answer
          </button>
        )}
      </div>
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense fallback={null}>
      <QuizContent />
    </Suspense>
  );
}
