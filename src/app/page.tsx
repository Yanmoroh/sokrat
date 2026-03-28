"use client";

import { useState, useCallback } from "react";
import { LessonStep, TaskResult } from "@/types/tasks";
import TaskRenderer from "@/components/TaskRenderer";
import TheoryView from "@/components/TheoryView";
import {
  Sparkles,
  ChevronRight,
  Trophy,
  RotateCcw,
  Loader2,
  BookOpen,
  Zap,
  Brain,
  Search,
} from "lucide-react";

const TOTAL_STEPS = 10;

const SUGGESTED_TOPICS = [
  "Бухгалтерский учёт: дебет и кредит",
  "Основы SQL запросов",
  "Процентные ставки и финансы",
  "Химические элементы и реакции",
  "Основы программирования на Python",
  "Анатомия человека",
  "История Древнего Рима",
  "Линейная алгебра: матрицы",
];

export default function Home() {
  const [topic, setTopic] = useState("");
  const [started, setStarted] = useState(false);
  const [steps, setSteps] = useState<LessonStep[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [scores, setScores] = useState<TaskResult[]>([]);
  const [finished, setFinished] = useState(false);

  const generateStep = useCallback(
    async (stepIndex: number) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ topic, stepIndex }),
        });
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Failed to generate step");
        }
        const data = await res.json();
        setSteps((prev) => [...prev, data.step]);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    },
    [topic]
  );

  const handleStart = async () => {
    if (!topic.trim()) return;
    setStarted(true);
    setSteps([]);
    setCurrentStepIndex(0);
    setScores([]);
    setFinished(false);
    await generateStep(0);
  };

  const handleNext = async () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex >= TOTAL_STEPS) {
      setFinished(true);
      return;
    }
    setCurrentStepIndex(nextIndex);
    if (nextIndex >= steps.length) {
      await generateStep(nextIndex);
    }
  };

  const handleTaskComplete = (result: TaskResult) => {
    setScores((prev) => [...prev, result]);
  };

  const handleReset = () => {
    setStarted(false);
    setSteps([]);
    setCurrentStepIndex(0);
    setScores([]);
    setFinished(false);
    setError(null);
    setTopic("");
  };

  const totalCorrect = scores.reduce((sum, s) => sum + s.correct, 0);
  const totalQuestions = scores.reduce((sum, s) => sum + s.total, 0);
  const percentage =
    totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  // Landing / topic input
  if (!started) {
    return (
      <div className="min-h-screen flex flex-col">
        {/* Hero */}
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="max-w-2xl w-full space-y-8 text-center">
            {/* Logo */}
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-primary/20 glow-primary">
                <Brain size={40} className="text-primary-light" />
              </div>
              <h1 className="text-5xl font-extrabold bg-gradient-to-r from-primary-light via-accent to-accent-2 bg-clip-text text-transparent">
                Сократ
              </h1>
              <p className="text-xl text-text-muted max-w-md mx-auto">
                Интерактивное обучение с помощью ИИ. Введите тему — получите серию
                интерактивных задач с нарастающей сложностью.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-surface-light rounded-2xl border border-surface-lighter">
                <Zap size={24} className="text-warning mx-auto mb-2" />
                <p className="text-sm text-text-muted">
                  Без скучного текста — только интерактив
                </p>
              </div>
              <div className="p-4 bg-surface-light rounded-2xl border border-surface-lighter">
                <BookOpen size={24} className="text-accent mx-auto mb-2" />
                <p className="text-sm text-text-muted">
                  Теория + практика вперемешку
                </p>
              </div>
              <div className="p-4 bg-surface-light rounded-2xl border border-surface-lighter">
                <Sparkles size={24} className="text-accent-2 mx-auto mb-2" />
                <p className="text-sm text-text-muted">
                  Нарастающая сложность
                </p>
              </div>
            </div>

            {/* Input */}
            <div className="space-y-4">
              <div className="relative">
                <Search
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
                />
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleStart()}
                  placeholder="Например: Бухгалтерский учёт, SQL, Химия..."
                  className="w-full pl-12 pr-4 py-4 bg-surface-light border-2 border-surface-lighter rounded-2xl text-lg text-text placeholder-text-muted/50 focus:outline-none focus:border-primary transition-all"
                />
              </div>
              <button
                onClick={handleStart}
                disabled={!topic.trim()}
                className="w-full py-4 bg-primary hover:bg-primary-dark rounded-2xl font-bold text-lg transition-all hover:scale-[1.02] glow-primary disabled:opacity-40 disabled:hover:scale-100 flex items-center justify-center gap-2"
              >
                <Sparkles size={20} />
                Начать обучение
              </button>
            </div>

            {/* Suggestions */}
            <div className="space-y-2">
              <p className="text-sm text-text-muted">Или выберите тему:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {SUGGESTED_TOPICS.map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      setTopic(t);
                    }}
                    className="px-3 py-1.5 bg-surface-light hover:bg-surface-lighter border border-surface-lighter rounded-xl text-sm text-text-muted hover:text-text transition-colors"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Finished screen
  if (finished) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-lg w-full text-center space-y-8">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-success/20">
            <Trophy size={48} className="text-success" />
          </div>
          <h2 className="text-3xl font-bold">Урок завершён!</h2>
          <p className="text-text-muted text-lg">
            Тема: <span className="text-text font-medium">{topic}</span>
          </p>

          {/* Score */}
          <div className="p-6 bg-surface-light rounded-2xl border border-surface-lighter space-y-4">
            <div className="text-6xl font-bold">
              <span
                className={
                  percentage >= 70
                    ? "text-success"
                    : percentage >= 40
                    ? "text-warning"
                    : "text-error"
                }
              >
                {percentage}%
              </span>
            </div>
            <p className="text-text-muted">
              Правильных ответов: {totalCorrect} из {totalQuestions}
            </p>
            <div className="w-full bg-surface-lighter rounded-full h-3">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${
                  percentage >= 70
                    ? "bg-success"
                    : percentage >= 40
                    ? "bg-warning"
                    : "bg-error"
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-surface-lighter hover:bg-surface-lighter/80 rounded-xl font-semibold flex items-center gap-2 transition-colors"
            >
              <RotateCcw size={18} />
              Новая тема
            </button>
            <button
              onClick={() => {
                setFinished(false);
                setStarted(true);
                setSteps([]);
                setCurrentStepIndex(0);
                setScores([]);
                generateStep(0);
              }}
              className="px-6 py-3 bg-primary hover:bg-primary-dark rounded-xl font-semibold flex items-center gap-2 transition-all glow-primary"
            >
              <RotateCcw size={18} />
              Пройти ещё раз
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main lesson view
  const currentStep = steps[currentStepIndex];
  const isTaskStep = currentStep?.type === "task";
  const isCurrentTaskCompleted = isTaskStep && scores.length > currentStepIndex / 2;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <header className="sticky top-0 z-10 bg-surface/80 backdrop-blur-lg border-b border-surface-lighter">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 text-text-muted hover:text-text transition-colors"
          >
            <Brain size={22} className="text-primary-light" />
            <span className="font-bold text-text">Сократ</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-sm text-text-muted hidden sm:block">
              {topic}
            </span>
            {/* Progress */}
            <div className="flex items-center gap-1.5">
              {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${
                    i === currentStepIndex
                      ? "w-6 bg-primary"
                      : i < currentStepIndex
                      ? "w-3 bg-primary/50"
                      : "w-3 bg-surface-lighter"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-mono text-text-muted">
              {currentStepIndex + 1}/{TOTAL_STEPS}
            </span>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 size={40} className="text-primary animate-spin" />
            <p className="text-text-muted">Генерация задания...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 space-y-4">
            <p className="text-error text-lg">{error}</p>
            <button
              onClick={() => generateStep(currentStepIndex)}
              className="px-6 py-2.5 bg-primary hover:bg-primary-dark rounded-xl font-semibold transition-all"
            >
              Попробовать снова
            </button>
          </div>
        ) : currentStep ? (
          <div className="space-y-6">
            {currentStep.type === "theory" ? (
              <>
                <TheoryView
                  title={currentStep.theoryTitle || ""}
                  content={currentStep.theoryContent || ""}
                />
                <button
                  onClick={handleNext}
                  className="px-6 py-3 bg-primary hover:bg-primary-dark rounded-xl font-semibold transition-all hover:scale-105 glow-primary flex items-center gap-2"
                >
                  Далее
                  <ChevronRight size={18} />
                </button>
              </>
            ) : currentStep.type === "task" && currentStep.task ? (
              <div className="space-y-6">
                <TaskRenderer
                  task={currentStep.task}
                  onComplete={handleTaskComplete}
                />
                {/* Show "Next" after task completion */}
                {isCurrentTaskCompleted && (
                  <div className="pt-4 border-t border-surface-lighter">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {scores[scores.length - 1] && (
                          <span
                            className={`text-sm font-medium ${
                              scores[scores.length - 1].correct ===
                              scores[scores.length - 1].total
                                ? "text-success"
                                : scores[scores.length - 1].correct > 0
                                ? "text-warning"
                                : "text-error"
                            }`}
                          >
                            {scores[scores.length - 1].correct}/
                            {scores[scores.length - 1].total} правильно
                          </span>
                        )}
                      </div>
                      <button
                        onClick={handleNext}
                        className="px-6 py-3 bg-primary hover:bg-primary-dark rounded-xl font-semibold transition-all hover:scale-105 glow-primary flex items-center gap-2"
                      >
                        {currentStepIndex >= TOTAL_STEPS - 1
                          ? "Завершить"
                          : "Далее"}
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        ) : null}
      </main>

      {/* Score bar */}
      {scores.length > 0 && (
        <footer className="sticky bottom-0 bg-surface/80 backdrop-blur-lg border-t border-surface-lighter">
          <div className="max-w-3xl mx-auto px-4 py-2 flex items-center justify-between text-sm">
            <span className="text-text-muted">
              Решено задач: {scores.length}
            </span>
            <span className="font-medium">
              Общий результат:{" "}
              <span
                className={
                  percentage >= 70
                    ? "text-success"
                    : percentage >= 40
                    ? "text-warning"
                    : "text-error"
                }
              >
                {percentage}%
              </span>{" "}
              ({totalCorrect}/{totalQuestions})
            </span>
          </div>
        </footer>
      )}
    </div>
  );
}
