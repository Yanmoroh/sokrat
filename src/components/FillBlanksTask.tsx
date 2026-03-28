"use client";

import { useState } from "react";
import {
  FillBlanksTask as FillBlanksTaskType,
  TaskResult,
} from "@/types/tasks";
import { Check, X, HelpCircle } from "lucide-react";

interface Props {
  task: FillBlanksTaskType;
  onComplete: (result: TaskResult) => void;
}

export default function FillBlanksTask({ task, onComplete }: Props) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState(false);

  const handleCheck = () => {
    const details: TaskResult["details"] = [];
    let correct = 0;
    let total = 0;
    const newResults: Record<string, boolean> = {};

    task.segments.forEach((seg) => {
      if (seg.type === "blank") {
        total++;
        const userAnswer = (values[seg.id] || "").trim();
        const isCorrect =
          userAnswer.toLowerCase() === seg.correctAnswer.toLowerCase();
        if (isCorrect) correct++;
        newResults[seg.id] = isCorrect;
        details.push({
          fieldId: seg.id,
          userAnswer,
          correctAnswer: seg.correctAnswer,
          isCorrect,
        });
      }
    });

    setResults(newResults);
    setChecked(true);
    onComplete({ correct, total, details });
  };

  return (
    <div className="space-y-6">
      <div className="text-lg leading-relaxed p-6 bg-surface-light rounded-2xl">
        {task.segments.map((seg, i) => {
          if (seg.type === "text") {
            return (
              <span key={i} className="whitespace-pre-wrap">
                {seg.value}
              </span>
            );
          }
          const isChecked = checked && results[seg.id] !== undefined;
          return (
            <span key={i} className="inline-flex items-center gap-1 mx-1 align-baseline">
              <input
                type="text"
                value={values[seg.id] || ""}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, [seg.id]: e.target.value }))
                }
                disabled={checked}
                style={{ width: seg.width || 100 }}
                className={`task-input inline-block ${
                  isChecked
                    ? results[seg.id]
                      ? "correct"
                      : "incorrect"
                    : "pulse-hint"
                }`}
                placeholder="..."
              />
              {isChecked &&
                (results[seg.id] ? (
                  <Check size={14} className="text-success" />
                ) : (
                  <span className="flex items-center gap-1">
                    <X size={14} className="text-error" />
                    <span className="text-xs text-success">
                      {seg.correctAnswer}
                    </span>
                  </span>
                ))}
            </span>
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
