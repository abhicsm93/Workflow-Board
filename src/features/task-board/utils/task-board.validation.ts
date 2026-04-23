import type {
  Stage,
  TaskInput,
  UiError
} from "@/features/task-board/models/task-board.types";
import { normalizeStageName } from "@/features/task-board/utils/task-board.utils";

const createError = (code: UiError["code"], message: string, field: string | null): UiError => ({
  code,
  message,
  field
});

export const validateTaskInput = (
  input: TaskInput,
  knownStageIds: Set<string>
): UiError | null => {
  if (!input.title.trim()) {
    return createError("VALIDATION_REQUIRED_TITLE", "Task title is required.", "title");
  }

  if (!knownStageIds.has(input.stageId)) {
    return createError("NOT_FOUND_STAGE", "Selected stage does not exist.", "stageId");
  }

  return null;
};

export const validateStageInput = (
  stageName: string,
  stages: Record<string, Stage>,
  stageIdToIgnore?: string
): UiError | null => {
  const normalizedName = normalizeStageName(stageName);
  if (!normalizedName) {
    return createError(
      "VALIDATION_REQUIRED_STAGE_NAME",
      "Stage name is required.",
      "name"
    );
  }

  const exists = Object.values(stages).some((stage) => {
    if (stageIdToIgnore && stage.id === stageIdToIgnore) {
      return false;
    }

    return stage.name.toLowerCase() === normalizedName.toLowerCase();
  });

  if (exists) {
    return createError(
      "VALIDATION_DUPLICATE_STAGE",
      "Stage names must be unique.",
      "name"
    );
  }

  return null;
};

export const validateStageOrder = (
  incomingOrder: string[],
  stages: Record<string, Stage>
): UiError | null => {
  const expectedIds = Object.keys(stages);
  if (incomingOrder.length !== expectedIds.length) {
    return createError(
      "INVALID_STAGE_ORDER",
      "Stage order must include each existing stage exactly once.",
      "stageOrder"
    );
  }

  const uniqueIds = new Set(incomingOrder);
  if (uniqueIds.size !== incomingOrder.length) {
    return createError(
      "INVALID_STAGE_ORDER",
      "Stage order contains duplicate stages.",
      "stageOrder"
    );
  }

  const hasUnknown = incomingOrder.some((id) => !expectedIds.includes(id));
  if (hasUnknown) {
    return createError("INVALID_STAGE_ORDER", "Stage order contains unknown stages.", "stageOrder");
  }

  return null;
};

