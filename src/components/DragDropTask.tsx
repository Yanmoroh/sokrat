"use client";

import { useState } from "react";
import { DragDropTask as DragDropTaskType, TaskResult } from "@/types/tasks";
import { Check, X, HelpCircle, Undo2 } from "lucide-react";

interface Props {
  task: DragDropTaskType;
  onComplete: (result: TaskResult) => void;
}

export default function DragDropTask({ task, onComplete }: Props) {
  // Track which zone each item is placed in
  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState(false);

  const unplaced = task.items.filter((item) => !placements[item.id]);

  const handleItemClick = (itemId: string) => {
    if (checked) return;
    setSelectedItem(selectedItem === itemId ? null : itemId);
  };

  const handleZoneClick = (zoneId: string) => {
    if (checked || !selectedItem) return;
    setPlacements((prev) => ({ ...prev, [selectedItem]: zoneId }));
    setSelectedItem(null);
  };

  const handleRemove = (itemId: string) => {
    if (checked) return;
    setPlacements((prev) => {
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
      const userZone = placements[item.id] || "";
      const isCorrect = userZone === item.correctZone;
      if (isCorrect) correct++;
      newResults[item.id] = isCorrect;
      details.push({
        fieldId: item.id,
        userAnswer: userZone,
        correctAnswer: item.correctZone,
        isCorrect,
      });
    });

    setResults(newResults);
    setChecked(true);
    onComplete({ correct, total, details });
  };

  const allPlaced = Object.keys(placements).length === task.items.length;

  return (
    <div className="space-y-6">
      {/* Unplaced items */}
      {unplaced.length > 0 && (
        <div className="space-y-2">
          <p className="text-text-muted text-sm">
            Выберите элемент и нажмите на зону:
          </p>
          <div className="flex flex-wrap gap-2">
            {unplaced.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`draggable-item ${
                  selectedItem === item.id
                    ? "border-primary bg-primary/20 scale-105"
                    : ""
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Drop zones */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {task.zones.map((zone) => {
          const zoneItems = task.items.filter(
            (item) => placements[item.id] === zone.id
          );
          return (
            <button
              key={zone.id}
              onClick={() => handleZoneClick(zone.id)}
              disabled={checked || !selectedItem}
              className={`text-left drop-zone ${
                selectedItem ? "over cursor-pointer" : ""
              } ${zoneItems.length > 0 ? "filled" : ""}`}
            >
              <h4 className="font-semibold text-primary-light mb-3 text-sm">
                {zone.label}
              </h4>
              <div className="flex flex-wrap gap-2 min-h-[40px]">
                {zoneItems.map((item) => {
                  const isChecked = checked && results[item.id] !== undefined;
                  return (
                    <span
                      key={item.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemove(item.id);
                      }}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm ${
                        isChecked
                          ? results[item.id]
                            ? "bg-success/20 border border-success"
                            : "bg-error/20 border border-error"
                          : "bg-surface-lighter cursor-pointer hover:bg-surface-lighter/80"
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
                {zoneItems.length === 0 && (
                  <span className="text-text-muted/30 text-sm italic">
                    Пусто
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
            disabled={!allPlaced}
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
