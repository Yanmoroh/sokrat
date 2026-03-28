"use client";

import { useState, useCallback } from "react";
import { SortingTask as SortingTaskType, TaskResult } from "@/types/tasks";
import { Check, X, HelpCircle, GripVertical, ArrowUp, ArrowDown } from "lucide-react";

interface Props {
  task: SortingTaskType;
  onComplete: (result: TaskResult) => void;
}

export default function SortingTask({ task, onComplete }: Props) {
  // Shuffle items initially
  const [items, setItems] = useState(() =>
    [...task.items].sort(() => Math.random() - 0.5)
  );
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState(false);

  const moveItem = useCallback(
    (fromIndex: number, toIndex: number) => {
      if (checked) return;
      const newItems = [...items];
      const [moved] = newItems.splice(fromIndex, 1);
      newItems.splice(toIndex, 0, moved);
      setItems(newItems);
    },
    [items, checked]
  );

  const handleCheck = () => {
    const details: TaskResult["details"] = [];
    let correct = 0;
    const total = items.length;
    const newResults: Record<string, boolean> = {};

    items.forEach((item, idx) => {
      const isCorrect = item.correctPosition === idx;
      if (isCorrect) correct++;
      newResults[item.id] = isCorrect;
      details.push({
        fieldId: item.id,
        userAnswer: String(idx),
        correctAnswer: String(item.correctPosition),
        isCorrect,
      });
    });

    setResults(newResults);
    setChecked(true);
    onComplete({ correct, total, details });
  };

  return (
    <div className="space-y-4">
      <p className="text-text-muted text-sm">
        Расставьте элементы в правильном порядке, используя кнопки
      </p>

      <div className="space-y-2">
        {items.map((item, idx) => {
          const isChecked = checked && results[item.id] !== undefined;
          return (
            <div
              key={item.id}
              className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                isChecked
                  ? results[item.id]
                    ? "border-success bg-success/10"
                    : "border-error bg-error/10"
                  : "border-surface-lighter bg-surface-light hover:border-primary-light"
              }`}
            >
              <GripVertical size={18} className="text-text-muted shrink-0" />
              <span className="flex-1">{item.label}</span>

              {!checked && (
                <div className="flex gap-1">
                  <button
                    onClick={() => moveItem(idx, idx - 1)}
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg bg-surface-lighter hover:bg-primary/30 disabled:opacity-20 transition-colors"
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button
                    onClick={() => moveItem(idx, idx + 1)}
                    disabled={idx === items.length - 1}
                    className="p-1.5 rounded-lg bg-surface-lighter hover:bg-primary/30 disabled:opacity-20 transition-colors"
                  >
                    <ArrowDown size={14} />
                  </button>
                </div>
              )}

              {isChecked && (
                <span>
                  {results[item.id] ? (
                    <Check size={16} className="text-success" />
                  ) : (
                    <X size={16} className="text-error" />
                  )}
                </span>
              )}

              <span className="text-sm text-text-muted font-mono w-6 text-center">
                {idx + 1}
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        {!checked && (
          <button
            onClick={handleCheck}
            className="px-6 py-2.5 bg-primary hover:bg-primary-dark rounded-xl font-semibold transition-all hover:scale-105 glow-primary"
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
