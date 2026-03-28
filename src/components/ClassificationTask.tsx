"use client";

import { useState } from "react";
import {
  ClassificationTask as ClassificationTaskType,
  TaskResult,
} from "@/types/tasks";
import { Check, X, HelpCircle, Undo2 } from "lucide-react";

interface Props {
  task: ClassificationTaskType;
  onComplete: (result: TaskResult) => void;
}

export default function ClassificationTask({ task, onComplete }: Props) {
  // Track which category each item is assigned to
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const unassigned = task.items.filter((item) => !assignments[item.id]);

  const handleItemClick = (itemId: string) => {
    if (checked) return;
    setSelectedItem(selectedItem === itemId ? null : itemId);
  };

  const handleCategoryClick = (catId: string) => {
    if (checked || !selectedItem) return;
    setAssignments((prev) => ({ ...prev, [selectedItem]: catId }));
    setSelectedItem(null);
  };

  const handleUnassign = (itemId: string) => {
    if (checked) return;
    setAssignments((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  };

  const handleCheck = () => {
    const details: TaskResult["details"] = [];
    let correct = 0;
    const total = task.items.length;
    const newResults: Record<string, boolean> = {};

    task.items.forEach((item) => {
      const userCat = assignments[item.id] || "";
      const isCorrect = userCat === item.correctCategory;
      if (isCorrect) correct++;
      newResults[item.id] = isCorrect;
      details.push({
        fieldId: item.id,
        userAnswer: userCat,
        correctAnswer: item.correctCategory,
        isCorrect,
      });
    });

    setResults(newResults);
    setChecked(true);
    onComplete({ correct, total, details });
  };

  const allAssigned = Object.keys(assignments).length === task.items.length;

  return (
    <div className="space-y-6">
      {/* Unassigned items pool */}
      {unassigned.length > 0 && (
        <div className="space-y-2">
          <p className="text-text-muted text-sm">
            Выберите элемент, затем нажмите на категорию:
          </p>
          <div className="flex flex-wrap gap-2">
            {unassigned.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`px-4 py-2 rounded-xl border-2 transition-all ${
                  selectedItem === item.id
                    ? "border-primary bg-primary/20 scale-105"
                    : "border-surface-lighter bg-surface-lighter hover:border-primary-light"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {task.categories.map((cat) => {
          const catItems = task.items.filter(
            (item) => assignments[item.id] === cat.id
          );
          return (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              disabled={checked || !selectedItem}
              className={`text-left p-4 rounded-2xl border-2 transition-all min-h-[120px] ${
                selectedItem
                  ? "border-primary/50 hover:border-primary cursor-pointer"
                  : "border-surface-lighter"
              }`}
              style={{
                borderColor: !selectedItem && cat.color ? cat.color + "40" : undefined,
                backgroundColor: cat.color ? cat.color + "08" : undefined,
              }}
            >
              <h4
                className="font-semibold mb-3 text-sm uppercase tracking-wider"
                style={{ color: cat.color || undefined }}
              >
                {cat.label}
              </h4>
              <div className="flex flex-wrap gap-2">
                {catItems.map((item) => {
                  const isChecked = checked && results[item.id] !== undefined;
                  return (
                    <span
                      key={item.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleUnassign(item.id);
                      }}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm transition-all ${
                        isChecked
                          ? results[item.id]
                            ? "bg-success/20 border border-success"
                            : "bg-error/20 border border-error"
                          : "bg-surface-lighter hover:bg-surface-lighter/80 cursor-pointer"
                      }`}
                    >
                      {item.label}
                      {!checked && <Undo2 size={12} className="text-text-muted" />}
                      {isChecked &&
                        (results[item.id] ? (
                          <Check size={12} className="text-success" />
                        ) : (
                          <X size={12} className="text-error" />
                        ))}
                    </span>
                  );
                })}
                {catItems.length === 0 && (
                  <span className="text-text-muted/40 text-sm italic">
                    Перетащите элементы сюда
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        {!checked && (
          <button
            onClick={handleCheck}
            disabled={!allAssigned}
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
