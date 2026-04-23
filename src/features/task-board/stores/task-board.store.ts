import { reactive } from "vue";
import type {
  BoardState,
  Stage,
  StageInput,
  Task,
  TaskInput,
  UiError
} from "@/features/task-board/models/task-board.types";
import { createSeedBoardState } from "@/mock/seed-data";
import {
  createId,
  normalizeDueDate,
  normalizeLabels,
  normalizeStageName
} from "@/features/task-board/utils/task-board.utils";
import {
  validateStageInput,
  validateStageOrder,
  validateTaskInput
} from "@/features/task-board/utils/task-board.validation";

const throwUiError = (error: UiError): never => {
  throw error;
};

const nowIso = (): string => new Date().toISOString();

const createFallbackStage = (state: BoardState): string => {
  const byName = Object.values(state.stages).find((stage) => stage.name.toLowerCase() === "to do");
  return byName?.id ?? state.board.stageOrder[0];
};

const reindexStages = (state: BoardState): void => {
  const stamp = nowIso();
  state.board.stageOrder.forEach((stageId, index) => {
    const current = state.stages[stageId];
    if (!current) {
      return;
    }

    state.stages[stageId] = {
      ...current,
      orderIndex: index,
      updatedAt: stamp
    };
  });

  state.board.updatedAt = stamp;
};

const ensureTaskStages = (state: BoardState): void => {
  const fallbackId = createFallbackStage(state);
  const stageIds = new Set(state.board.stageOrder);
  const stamp = nowIso();

  for (const key of Object.keys(state.tasks)) {
    const item = state.tasks[key];
    if (stageIds.has(item.stageId)) {
      continue;
    }

    state.tasks[key] = {
      ...item,
      stageId: fallbackId,
      updatedAt: stamp
    };
  }
};

export interface TaskBoardStore {
  state: BoardState;
  createTask: (input: TaskInput) => Task;
  moveTask: (taskId: string, targetStageId: string) => Task;
  addStage: (input: StageInput) => Stage;
  renameStage: (stageId: string, newName: string) => Stage;
  reorderStages: (stageIdsInOrder: string[]) => Stage[];
  removeStage: (stageId: string) => Stage | null;
}

export const createTaskBoardStore = (): TaskBoardStore => {
  const state = reactive<BoardState>(createSeedBoardState());

  const createTaskMutation = (input: TaskInput): Task => {
    const stageError = validateTaskInput(input, new Set(state.board.stageOrder));
    if (stageError) {
      throwUiError(stageError);
    }

    const timestamp = nowIso();
    const task: Task = {
      id: createId("task"),
      boardId: state.board.id,
      stageId: input.stageId,
      title: input.title.trim(),
      description: input.description.trim(),
      priority: input.priority,
      dueDate: normalizeDueDate(input.dueDate),
      labels: normalizeLabels(input.labels),
      createdAt: timestamp,
      updatedAt: timestamp
    };

    state.tasks[task.id] = task;
    state.board.updatedAt = timestamp;
    return task;
  };

  const moveTaskMutation = (taskId: string, targetStageId: string): Task => {
    const task = state.tasks[taskId];
    if (!task) {
      throwUiError({
        code: "NOT_FOUND_TASK",
        message: "Task not found.",
        field: "taskId"
      });
    }

    if (!state.stages[targetStageId]) {
      throwUiError({
        code: "NOT_FOUND_STAGE",
        message: "Target stage not found.",
        field: "stageId"
      });
    }

    const moved: Task = {
      ...task,
      stageId: targetStageId,
      updatedAt: nowIso()
    };

    state.tasks[taskId] = moved;
    state.lastMovedTaskId = taskId;
    state.board.updatedAt = moved.updatedAt;
    return moved;
  };

  const addStageMutation = (input: StageInput): Stage => {
    const stageError = validateStageInput(input.name, state.stages);
    if (stageError) {
      throwUiError(stageError);
    }

    const stageId = createId("stage");
    const stamp = nowIso();
    const insertAt =
      typeof input.insertAtIndex === "number"
        ? Math.max(0, Math.min(input.insertAtIndex, state.board.stageOrder.length))
        : state.board.stageOrder.length;

    const stage: Stage = {
      id: stageId,
      boardId: state.board.id,
      name: normalizeStageName(input.name),
      orderIndex: insertAt,
      createdAt: stamp,
      updatedAt: stamp
    };

    state.stages[stageId] = stage;
    state.board.stageOrder.splice(insertAt, 0, stageId);
    reindexStages(state);
    ensureTaskStages(state);
    return stage;
  };

  const renameStageMutation = (stageId: string, newName: string): Stage => {
    const stage = state.stages[stageId];
    if (!stage) {
      throwUiError({
        code: "NOT_FOUND_STAGE",
        message: "Stage not found.",
        field: "stageId"
      });
    }

    const stageError = validateStageInput(newName, state.stages, stageId);
    if (stageError) {
      throwUiError(stageError);
    }

    const renamed: Stage = {
      ...stage,
      name: normalizeStageName(newName),
      updatedAt: nowIso()
    };

    state.stages[stageId] = renamed;
    state.board.updatedAt = renamed.updatedAt;
    return renamed;
  };

  const reorderStagesMutation = (stageIdsInOrder: string[]): Stage[] => {
    const stageError = validateStageOrder(stageIdsInOrder, state.stages);
    if (stageError) {
      throwUiError(stageError);
    }

    state.board.stageOrder = [...stageIdsInOrder];
    reindexStages(state);
    ensureTaskStages(state);

    return state.board.stageOrder.map((stageId) => state.stages[stageId]).filter(Boolean);
  };

  const removeStageMutation = (stageId: string): Stage | null => {
    if (!state.stages[stageId]) {
      return null;
    }

    if (state.board.stageOrder.length === 1) {
      throwUiError({
        code: "INVALID_STAGE_ORDER",
        message: "At least one stage is required.",
        field: "stageOrder"
      });
    }

    const removed = state.stages[stageId];
    delete state.stages[stageId];
    state.board.stageOrder = state.board.stageOrder.filter((id) => id !== stageId);
    reindexStages(state);
    ensureTaskStages(state);
    return removed;
  };

  return {
    state,
    createTask: createTaskMutation,
    moveTask: moveTaskMutation,
    addStage: addStageMutation,
    renameStage: renameStageMutation,
    reorderStages: reorderStagesMutation,
    removeStage: removeStageMutation
  };
};

let storeSingleton: TaskBoardStore | null = null;

export const useTaskBoardStore = (): TaskBoardStore => {
  if (!storeSingleton) {
    storeSingleton = createTaskBoardStore();
  }

  return storeSingleton;
};
