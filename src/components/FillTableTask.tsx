"use client";

import { useState } from "react";
import { FillTableTask as FillTableTaskType, TaskResult } from "@/types/tasks";
import { Check, X, HelpCircle } from "lucide-react";

interface Props {
  task: FillTableTaskType;
  onComplete: (result: TaskResult) => void;
}

export default function FillTableTask({ task, onComplete }: Props) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState(false);

  const handleChange = (rowIdx: number, colIdx: number, value: string) => {
    const key = `${rowIdx}-${colIdx}`;
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleCheck = () => {
    const details: TaskResult["details"] = [];
    let correct = 0;
    let total = 0;
    const newResults: Record<string, boolean> = {};

    task.table.rows.forEach((row, rowIdx) => {
      row.cells.forEach((cell, colIdx) => {
        if (cell.editable && cell.correctAnswer !== undefined) {
          total++;
          const key = `${rowIdx}-${colIdx}`;
          const userAnswer = (values[key] || "").trim();
          const isCorrect =
            userAnswer.toLowerCase() === cell.correctAnswer.toLowerCase();
          if (isCorrect) correct++;
          newResults[key] = isCorrect;
          details.push({
            fieldId: key,
            userAnswer,
            correctAnswer: cell.correctAnswer,
            isCorrect,
          });
        }
      });
    });

    setResults(newResults);
    setChecked(true);
    onComplete({ correct, total, details });
  };

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-xl border border-surface-lighter">
        <table className="w-full">
          <thead>
            <tr className="bg-surface-lighter">
              {task.table.headers.map((h, i) => (
                <th
                  key={i}
                  className="px-4 py-3 text-left text-sm font-semibold text-primary-light"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {task.table.rows.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className="border-t border-surface-lighter hover:bg-surface-light/50 transition-colors"
              >
                {row.cells.map((cell, colIdx) => {
                  const key = `${rowIdx}-${colIdx}`;
                  const isChecked = checked && results[key] !== undefined;
                  return (
                    <td key={colIdx} className="px-4 py-3">
                      {cell.editable ? (
                        <div className="relative">
                          <input
                            type={cell.format === "number" || cell.format === "currency" || cell.format === "percent" ? "text" : "text"}
                            inputMode={cell.format === "number" || cell.format === "currency" || cell.format === "percent" ? "decimal" : "text"}
                            value={values[key] || ""}
                            onChange={(e) =>
                              handleChange(rowIdx, colIdx, e.target.value)
                            }
                            disabled={checked}
                            className={`task-input w-full ${
                              isChecked
                                ? results[key]
                                  ? "correct"
                                  : "incorrect"
                                : ""
                            }`}
                            placeholder={
                              cell.format === "currency"
                                ? "₽"
                                : cell.format === "percent"
                                ? "%"
                                : "..."
                            }
                          />
                          {isChecked && (
                            <span className="absolute right-2 top-1/2 -translate-y-1/2">
                              {results[key] ? (
                                <Check size={16} className="text-success" />
                              ) : (
                                <X size={16} className="text-error" />
                              )}
                            </span>
                          )}
                          {checked && !results[key] && (
                            <div className="text-xs text-success mt-1">
                              Правильный ответ: {cell.correctAnswer}
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="text-text-muted">{cell.value}</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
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
