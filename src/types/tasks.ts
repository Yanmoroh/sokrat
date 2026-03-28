// === Interactive Task Type System ===
// Each task type maps to a specific interactive component.
// AI generates structured JSON conforming to these types.

export type TaskType =
  | "fill_table"
  | "fill_blanks"
  | "drag_drop"
  | "matching"
  | "sorting"
  | "classification"
  | "calculator_steps"
  | "multiple_choice"
  | "timeline";

// Base task structure
export interface BaseTask {
  id: string;
  type: TaskType;
  title: string;
  description: string;
  hint?: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
}

// Fill a table with missing values (accounting, reports, schedules)
export interface FillTableTask extends BaseTask {
  type: "fill_table";
  table: {
    headers: string[];
    rows: TableRow[];
  };
}

export interface TableRow {
  cells: TableCell[];
}

export interface TableCell {
  value: string; // displayed value or empty string for inputs
  editable: boolean;
  correctAnswer?: string; // for editable cells
  format?: "number" | "text" | "currency" | "percent";
}

// Text with inline blanks to fill in
export interface FillBlanksTask extends BaseTask {
  type: "fill_blanks";
  // Segments: either plain text or an input blank
  segments: FillBlanksSegment[];
}

export type FillBlanksSegment =
  | { type: "text"; value: string }
  | { type: "blank"; id: string; correctAnswer: string; width?: number };

// Drag items to correct drop zones
export interface DragDropTask extends BaseTask {
  type: "drag_drop";
  items: DragItem[];
  zones: DropZone[];
}

export interface DragItem {
  id: string;
  label: string;
  correctZone: string; // zone id
}

export interface DropZone {
  id: string;
  label: string;
}

// Match items from two columns
export interface MatchingTask extends BaseTask {
  type: "matching";
  leftItems: { id: string; label: string }[];
  rightItems: { id: string; label: string }[];
  correctPairs: { left: string; right: string }[];
}

// Arrange items in correct order
export interface SortingTask extends BaseTask {
  type: "sorting";
  items: { id: string; label: string; correctPosition: number }[];
}

// Sort items into categories
export interface ClassificationTask extends BaseTask {
  type: "classification";
  categories: { id: string; label: string; color?: string }[];
  items: { id: string; label: string; correctCategory: string }[];
}

// Step-by-step calculation with input fields
export interface CalculatorStepsTask extends BaseTask {
  type: "calculator_steps";
  steps: CalculatorStep[];
}

export interface CalculatorStep {
  id: string;
  instruction: string;
  formula?: string; // display formula like "A + B = ?"
  inputs: {
    id: string;
    label: string;
    correctAnswer: string;
    format?: "number" | "currency" | "percent";
  }[];
}

// Multiple choice (visual cards, not boring radio buttons)
export interface MultipleChoiceTask extends BaseTask {
  type: "multiple_choice";
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    explanation?: string;
  }[];
  multiSelect?: boolean;
}

// Place events on a timeline
export interface TimelineTask extends BaseTask {
  type: "timeline";
  events: {
    id: string;
    label: string;
    correctPosition: number;
    description?: string;
  }[];
}

// Union of all task types
export type Task =
  | FillTableTask
  | FillBlanksTask
  | DragDropTask
  | MatchingTask
  | SortingTask
  | ClassificationTask
  | CalculatorStepsTask
  | MultipleChoiceTask
  | TimelineTask;

// A lesson is a series of steps (theory + tasks)
export interface LessonStep {
  type: "theory" | "task";
  // For theory steps
  theoryTitle?: string;
  theoryContent?: string; // markdown-like content
  // For task steps
  task?: Task;
}

export interface Lesson {
  topic: string;
  title: string;
  description: string;
  steps: LessonStep[];
}

// User's answer state
export interface TaskAnswers {
  [fieldId: string]: string;
}

export interface TaskResult {
  correct: number;
  total: number;
  details: {
    fieldId: string;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
  }[];
}
