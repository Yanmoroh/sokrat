"use client";

import { Task, TaskResult } from "@/types/tasks";
import FillTableTask from "./FillTableTask";
import FillBlanksTask from "./FillBlanksTask";
import DragDropTask from "./DragDropTask";
import MatchingTask from "./MatchingTask";
import SortingTask from "./SortingTask";
import ClassificationTask from "./ClassificationTask";
import CalculatorStepsTask from "./CalculatorStepsTask";
import MultipleChoiceTask from "./MultipleChoiceTask";
import TimelineTask from "./TimelineTask";
import {
  Table2,
  TextCursorInput,
  ArrowRightLeft,
  Link2,
  ListOrdered,
  FolderTree,
  Calculator,
  CheckSquare,
  Clock,
} from "lucide-react";

interface Props {
  task: Task;
  onComplete: (result: TaskResult) => void;
}

const TASK_ICONS: Record<string, React.ReactNode> = {
  fill_table: <Table2 size={18} />,
  fill_blanks: <TextCursorInput size={18} />,
  drag_drop: <ArrowRightLeft size={18} />,
  matching: <Link2 size={18} />,
  sorting: <ListOrdered size={18} />,
  classification: <FolderTree size={18} />,
  calculator_steps: <Calculator size={18} />,
  multiple_choice: <CheckSquare size={18} />,
  timeline: <Clock size={18} />,
};

const TASK_LABELS: Record<string, string> = {
  fill_table: "Заполнение таблицы",
  fill_blanks: "Заполнение пропусков",
  drag_drop: "Перетаскивание",
  matching: "Соединение пар",
  sorting: "Сортировка",
  classification: "Классификация",
  calculator_steps: "Пошаговые вычисления",
  multiple_choice: "Выбор ответа",
  timeline: "Хронология",
};

const DIFFICULTY_COLORS = [
  "bg-success",
  "bg-success-light",
  "bg-warning",
  "bg-error-light",
  "bg-error",
];

export default function TaskRenderer({ task, onComplete }: Props) {
  return (
    <div className="space-y-4">
      {/* Task header */}
      <div className="flex items-center gap-3 flex-wrap">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/15 text-primary-light rounded-lg text-sm font-medium">
          {TASK_ICONS[task.type]}
          {TASK_LABELS[task.type]}
        </span>
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${
                i < task.difficulty
                  ? DIFFICULTY_COLORS[task.difficulty - 1]
                  : "bg-surface-lighter"
              }`}
            />
          ))}
        </div>
      </div>

      <h3 className="text-xl font-bold">{task.title}</h3>
      <p className="text-text-muted">{task.description}</p>

      {/* Task component */}
      <div className="mt-4">
        {task.type === "fill_table" && (
          <FillTableTask task={task} onComplete={onComplete} />
        )}
        {task.type === "fill_blanks" && (
          <FillBlanksTask task={task} onComplete={onComplete} />
        )}
        {task.type === "drag_drop" && (
          <DragDropTask task={task} onComplete={onComplete} />
        )}
        {task.type === "matching" && (
          <MatchingTask task={task} onComplete={onComplete} />
        )}
        {task.type === "sorting" && (
          <SortingTask task={task} onComplete={onComplete} />
        )}
        {task.type === "classification" && (
          <ClassificationTask task={task} onComplete={onComplete} />
        )}
        {task.type === "calculator_steps" && (
          <CalculatorStepsTask task={task} onComplete={onComplete} />
        )}
        {task.type === "multiple_choice" && (
          <MultipleChoiceTask task={task} onComplete={onComplete} />
        )}
        {task.type === "timeline" && (
          <TimelineTask task={task} onComplete={onComplete} />
        )}
      </div>
    </div>
  );
}
