"use client";

import { useState } from "react";
import { MatchingTask as MatchingTaskType, TaskResult } from "@/types/tasks";
import { Check, X, HelpCircle, Link2 } from "lucide-react";

interface Props {
  task: MatchingTaskType;
  onComplete: (result: TaskResult) => void;
}

export default function MatchingTask({ task, onComplete }: Props) {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [pairs, setPairs] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState(false);

  const handleLeftClick = (id: string) => {
    if (checked) return;
    setSelectedLeft(selectedLeft === id ? null : id);
  };

  const handleRightClick = (id: string) => {
    if (checked || !selectedLeft) return;
    // Remove any existing pair with this right item
    const newPairs = { ...pairs };
    Object.keys(newPairs).forEach((k) => {
      if (newPairs[k] === id) delete newPairs[k];
    });
    newPairs[selectedLeft] = id;
    setPairs(newPairs);
    setSelectedLeft(null);
  };

  const removePair = (leftId: string) => {
    if (checked) return;
    const newPairs = { ...pairs };
    delete newPairs[leftId];
    setPairs(newPairs);
  };

  const handleCheck = () => {
    const details: TaskResult["details"] = [];
    let correct = 0;
    const total = task.correctPairs.length;
    const newResults: Record<string, boolean> = {};

    task.correctPairs.forEach((cp) => {
      const userRight = pairs[cp.left];
      const isCorrect = userRight === cp.right;
      if (isCorrect) correct++;
      newResults[cp.left] = isCorrect;
      details.push({
        fieldId: cp.left,
        userAnswer: userRight || "",
        correctAnswer: cp.right,
        isCorrect,
      });
    });

    setResults(newResults);
    setChecked(true);
    onComplete({ correct, total, details });
  };

  const getColor = (leftId: string): string => {
    const colors = [
      "bg-primary/20 border-primary",
      "bg-accent/20 border-accent",
      "bg-accent-2/20 border-accent-2",
      "bg-success/20 border-success",
      "bg-warning/20 border-warning",
      "bg-error/20 border-error",
    ];
    const idx = task.leftItems.findIndex((l) => l.id === leftId);
    return colors[idx % colors.length];
  };

  const pairedRight = new Set(Object.values(pairs));

  return (
    <div className="space-y-6">
      <p className="text-text-muted text-sm">
        Нажмите на элемент слева, затем на соответствующий справа, чтобы
        создать пару
      </p>

      <div className="grid grid-cols-2 gap-6">
        {/* Left column */}
        <div className="space-y-3">
          {task.leftItems.map((item) => {
            const isPaired = pairs[item.id] !== undefined;
            const isSelected = selectedLeft === item.id;
            const isChecked = checked && results[item.id] !== undefined;
            return (
              <button
                key={item.id}
                onClick={() =>
                  isPaired ? removePair(item.id) : handleLeftClick(item.id)
                }
                disabled={checked}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  isChecked
                    ? results[item.id]
                      ? "border-success bg-success/10"
                      : "border-error bg-error/10"
                    : isSelected
                    ? "border-primary bg-primary/10 scale-[1.02]"
                    : isPaired
                    ? getColor(item.id)
                    : "border-surface-lighter bg-surface-lighter hover:border-primary-light"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{item.label}</span>
                  {isPaired && !checked && (
                    <Link2 size={14} className="text-primary-light" />
                  )}
                  {isChecked &&
                    (results[item.id] ? (
                      <Check size={16} className="text-success" />
                    ) : (
                      <X size={16} className="text-error" />
                    ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right column */}
        <div className="space-y-3">
          {task.rightItems.map((item) => {
            const pairedByLeft = Object.entries(pairs).find(
              ([, v]) => v === item.id
            );
            const isPaired = pairedByLeft !== undefined;
            return (
              <button
                key={item.id}
                onClick={() => handleRightClick(item.id)}
                disabled={checked || (isPaired && !selectedLeft)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  checked
                    ? isPaired
                      ? results[pairedByLeft![0]]
                        ? "border-success bg-success/10"
                        : "border-error bg-error/10"
                      : "border-surface-lighter bg-surface-lighter"
                    : isPaired
                    ? getColor(pairedByLeft![0])
                    : selectedLeft
                    ? "border-surface-lighter bg-surface-lighter hover:border-primary-light cursor-pointer"
                    : "border-surface-lighter bg-surface-lighter opacity-60"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-3">
        {!checked && (
          <button
            onClick={handleCheck}
            disabled={Object.keys(pairs).length < task.correctPairs.length}
            className="px-6 py-2.5 bg-primary hover:bg-primary-dark rounded-xl font-semibold transition-all hover:scale-105 glow-primary disabled:opacity-40 disabled:hover:scale-100"
          >
            Проверить
          </button>
        )}
        {task.hint && !checked && (
          <button
            onClick={() => setShowHint(!showHint)}
            className="px-4 py-2.5 bg-surface-lighter hover:bg-surface-lighter/80 rounded-xl flex items-center gap-2 text-text-muted hover:text-text transition-colors"
          >
            <HelpCircle size={16} />
            Подсказка
          </button>
        )}
      </div>

      {showHint && task.hint && (
        <div className="p-4 bg-warning/10 border border-warning/30 rounded-xl text-sm text-warning">
          💡 {task.hint}
        </div>
      )}
    </div>
  );
}
