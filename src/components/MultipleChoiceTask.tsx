"use client";

import { useState } from "react";
import {
  MultipleChoiceTask as MultipleChoiceTaskType,
  TaskResult,
} from "@/types/tasks";
import { Check, X, HelpCircle } from "lucide-react";

interface Props {
  task: MultipleChoiceTaskType;
  onComplete: (result: TaskResult) => void;
}

export default function MultipleChoiceTask({ task, onComplete }: Props) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [checked, setChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const handleToggle = (id: string) => {
    if (checked) return;
    setSelected((prev) => {
      const next = new Set(prev);
      if (task.multiSelect) {
        if (next.has(id)) next.delete(id);
        else next.add(id);
      } else {
        next.clear();
        next.add(id);
      }
      return next;
    });
  };

  const handleCheck = () => {
    const details: TaskResult["details"] = [];
    let correct = 0;
    const total = task.options.filter((o) => o.isCorrect).length;

    task.options.forEach((opt) => {
      const isSelected = selected.has(opt.id);
      const isCorrect = opt.isCorrect === isSelected;
      if (opt.isCorrect && isSelected) correct++;
      details.push({
        fieldId: opt.id,
        userAnswer: isSelected ? "selected" : "not_selected",
        correctAnswer: opt.isCorrect ? "selected" : "not_selected",
        isCorrect,
      });
    });

    setChecked(true);
    onComplete({ correct, total, details });
  };

  return (
    <div className="space-y-4">
      {task.multiSelect && (
        <p className="text-text-muted text-sm">
          Выберите все правильные варианты
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {task.options.map((opt) => {
          const isSelected = selected.has(opt.id);
          return (
            <button
              key={opt.id}
              onClick={() => handleToggle(opt.id)}
              disabled={checked}
              className={`relative text-left p-5 rounded-2xl border-2 transition-all ${
                checked
                  ? opt.isCorrect
                    ? "border-success bg-success/10"
                    : isSelected
                    ? "border-error bg-error/10"
                    : "border-surface-lighter bg-surface-light opacity-60"
                  : isSelected
                  ? "border-primary bg-primary/10 scale-[1.02]"
                  : "border-surface-lighter bg-surface-light hover:border-primary-light hover:scale-[1.01]"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-base">{opt.label}</span>
                {checked &&
                  (opt.isCorrect ? (
                    <Check size={18} className="text-success shrink-0 mt-0.5" />
                  ) : isSelected ? (
                    <X size={18} className="text-error shrink-0 mt-0.5" />
                  ) : null)}
              </div>
              {checked && opt.explanation && (
                <p className="mt-2 text-sm text-text-muted">{opt.explanation}</p>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        {!checked && (
          <button
            onClick={handleCheck}
            disabled={selected.size === 0}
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
