export type Priority = "high" | "medium" | "low";
export type Label = string;

export interface Board {
  id: string;
  name: string;
  stageOrder: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Stage {
  id: string;
  boardId: string;
  name: string;
  orderIndex: number;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  boardId: string;
  stageId: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
  labels: Label[];
  createdAt: string;
  updatedAt: string;
}

export interface TaskInput {
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
  labels: Label[];
  stageId: string;
}

export interface StageInput {
  name: string;
  insertAtIndex?: number;
}

export interface BoardViewStage extends Stage {
  tasks: Task[];
}

export interface BoardView {
  board: Board;
  stages: BoardViewStage[];
}

export interface UiError {
  code:
    | "VALIDATION_REQUIRED_TITLE"
    | "VALIDATION_DUPLICATE_STAGE"
    | "VALIDATION_REQUIRED_STAGE_NAME"
    | "NOT_FOUND_TASK"
    | "NOT_FOUND_STAGE"
    | "INVALID_STAGE_ORDER";
  message: string;
  field: string | null;
}

export interface BoardState {
  board: Board;
  stages: Record<string, Stage>;
  tasks: Record<string, Task>;
  lastMovedTaskId: string | null;
}
