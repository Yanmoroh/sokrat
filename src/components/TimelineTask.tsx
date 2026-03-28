"use client";

import { useState, useCallback } from "react";
import { TimelineTask as TimelineTaskType, TaskResult } from "@/types/tasks";
import { Check, X, HelpCircle, ArrowUp, ArrowDown } from "lucide-react";

interface Props {
  task: TimelineTaskType;
  onComplete: (result: TaskResult) => void;
}

export default function TimelineTask({ task, onComplete }: Props) {
  const [events, setEvents] = useState(() =>
    [...task.events].sort(() => Math.random() - 0.5)
  );
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState(false);

  const moveEvent = useCallback(
    (fromIndex: number, toIndex: number) => {
      if (checked || toIndex < 0 || toIndex >= events.length) return;
      const newEvents = [...events];
      const [moved] = newEvents.splice(fromIndex, 1);
      newEvents.splice(toIndex, 0, moved);
      setEvents(newEvents);
    },
    [events, checked]
  );

  const handleCheck = () => {
    const details: TaskResult["details"] = [];
    let correct = 0;
    const total = events.length;
    const newResults: Record<string, boolean> = {};

    events.forEach((event, idx) => {
      const isCorrect = event.correctPosition === idx;
      if (isCorrect) correct++;
      newResults[event.id] = isCorrect;
      details.push({
        fieldId: event.id,
        userAnswer: String(idx),
        correctAnswer: String(event.correctPosition),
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
        Расположите события в хронологическом порядке
      </p>

      {/* Timeline visualization */}
      <div className="relative">
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-primary/20" />
        <div className="space-y-3">
          {events.map((event, idx) => {
            const isChecked = checked && results[event.id] !== undefined;
            return (
              <div key={event.id} className="relative flex items-center gap-4 pl-12">
                {/* Timeline dot */}
                <div
                  className={`absolute left-4 w-4 h-4 rounded-full border-2 ${
                    isChecked
                      ? results[event.id]
                        ? "border-success bg-success"
                        : "border-error bg-error"
                      : "border-primary bg-surface"
                  }`}
                />

                <div
                  className={`flex-1 flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                    isChecked
                      ? results[event.id]
                        ? "border-success bg-success/10"
                        : "border-error bg-error/10"
                      : "border-surface-lighter bg-surface-light"
                  }`}
                >
                  <div className="flex-1">
                    <p className="font-medium">{event.label}</p>
                    {event.description && (
                      <p className="text-sm text-text-muted mt-1">
                        {event.description}
                      </p>
                    )}
                  </div>

                  {!checked && (
                    <div className="flex gap-1">
                      <button
                        onClick={() => moveEvent(idx, idx - 1)}
                        disabled={idx === 0}
                        className="p-1.5 rounded-lg bg-surface-lighter hover:bg-primary/30 disabled:opacity-20 transition-colors"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        onClick={() => moveEvent(idx, idx + 1)}
                        disabled={idx === events.length - 1}
                        className="p-1.5 rounded-lg bg-surface-lighter hover:bg-primary/30 disabled:opacity-20 transition-colors"
                      >
                        <ArrowDown size={14} />
                      </button>
                    </div>
                  )}

                  {isChecked &&
                    (results[event.id] ? (
                      <Check size={16} className="text-success" />
                    ) : (
                      <X size={16} className="text-error" />
                    ))}
                </div>
              </div>
            );
          })}
        </div>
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
