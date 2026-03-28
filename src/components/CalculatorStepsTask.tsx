"use client";

import { useState } from "react";
import {
  CalculatorStepsTask as CalculatorStepsTaskType,
  TaskResult,
} from "@/types/tasks";
import { Check, X, HelpCircle, ChevronRight } from "lucide-react";

interface Props {
  task: CalculatorStepsTaskType;
  onComplete: (result: TaskResult) => void;
}

export default function CalculatorStepsTask({ task, onComplete }: Props) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [currentStep, setCurrentStep] = useState(0);
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState(false);

  const handleCheck = () => {
    const details: TaskResult["details"] = [];
    let correct = 0;
    let total = 0;
    const newResults: Record<string, boolean> = {};

    task.steps.forEach((step) => {
      step.inputs.forEach((inp) => {
        total++;
        const userAnswer = (values[inp.id] || "").trim();
        const isCorrect =
          userAnswer.toLowerCase() === inp.correctAnswer.toLowerCase();
        if (isCorrect) correct++;
        newResults[inp.id] = isCorrect;
        details.push({
          fieldId: inp.id,
          userAnswer,
          correctAnswer: inp.correctAnswer,
          isCorrect,
        });
      });
    });

    setResults(newResults);
    setChecked(true);
    onComplete({ correct, total, details });
  };

  const canAdvance = () => {
    const step = task.steps[currentStep];
    return step.inputs.every((inp) => (values[inp.id] || "").trim() !== "");
  };

  return (
    <div className="space-y-4">
      {/* Step progress */}
      <div className="flex items-center gap-2 mb-4">
        {task.steps.map((step, idx) => (
          <div key={step.id} className="flex items-center">
            <button
              onClick={() => !checked && idx <= currentStep && setCurrentStep(idx)}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                idx === currentStep
                  ? "bg-primary text-white glow-primary"
                  : idx < currentStep
                  ? "bg-primary/30 text-primary-light"
                  : "bg-surface-lighter text-text-muted"
              }`}
            >
              {idx + 1}
            </button>
            {idx < task.steps.length - 1 && (
              <div
                className={`w-8 h-0.5 ${
                  idx < currentStep ? "bg-primary/50" : "bg-surface-lighter"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Current step */}
      {task.steps.map((step, idx) => (
        <div
          key={step.id}
          className={`${idx <= currentStep || checked ? "block" : "hidden"}`}
        >
          <div
            className={`p-5 rounded-2xl border-2 transition-all ${
              idx === currentStep && !checked
                ? "border-primary/30 bg-surface-light"
                : "border-surface-lighter bg-surface-light/50"
            }`}
          >
            <div className="flex items-start gap-3 mb-4">
              <span className="shrink-0 w-7 h-7 rounded-lg bg-primary/20 flex items-center justify-center text-primary text-sm font-bold">
                {idx + 1}
              </span>
              <p className="text-text font-medium">{step.instruction}</p>
            </div>

            {step.formula && (
              <div className="mb-4 p-3 bg-surface rounded-xl font-mono text-accent text-center text-lg">
                {step.formula}
              </div>
            )}

            <div className="flex flex-wrap gap-4">
              {step.inputs.map((inp) => {
                const isChecked = checked && results[inp.id] !== undefined;
                return (
                  <div key={inp.id} className="flex flex-col gap-1">
                    <label className="text-xs text-text-muted">{inp.label}</label>
                    <div className="relative">
                      <input
                        type="text"
                        inputMode={
                          inp.format === "number" ||
                          inp.format === "currency" ||
                          inp.format === "percent"
                            ? "decimal"
                            : "text"
                        }
                        value={values[inp.id] || ""}
                        onChange={(e) =>
                          setValues((prev) => ({
                            ...prev,
                            [inp.id]: e.target.value,
                          }))
                        }
                        disabled={checked}
                        className={`task-input w-32 ${
                          isChecked
                            ? results[inp.id]
                              ? "correct"
                              : "incorrect"
                            : ""
                        }`}
                        placeholder={
                          inp.format === "currency"
                            ? "₽"
                            : inp.format === "percent"
                            ? "%"
                            : "?"
                        }
                      />
                      {isChecked && (
                        <span className="absolute right-2 top-1/2 -translate-y-1/2">
                          {results[inp.id] ? (
                            <Check size={14} className="text-success" />
                          ) : (
                            <X size={14} className="text-error" />
                          )}
                        </span>
                      )}
                    </div>
                    {checked && !results[inp.id] && (
                      <span className="text-xs text-success">
                        Правильно: {inp.correctAnswer}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ))}

      <div className="flex items-center gap-3">
        {!checked && currentStep < task.steps.length - 1 && (
          <button
            onClick={() => setCurrentStep(currentStep + 1)}
            disabled={!canAdvance()}
            className="px-5 py-2.5 bg-accent/20 hover:bg-accent/30 text-accent rounded-xl font-semibold transition-all flex items-center gap-2 disabled:opacity-40"
          >
            Далее <ChevronRight size={16} />
          </button>
        )}
        {!checked && currentStep === task.steps.length - 1 && (
          <button
            onClick={handleCheck}
            className="px-6 py-2.5 bg-primary hover:bg-primary-dark rounded-xl font-semibold transition-all hover:scale-105 glow-primary"
          >
            Проверить всё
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
