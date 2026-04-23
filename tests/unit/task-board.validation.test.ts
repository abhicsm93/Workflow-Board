import { describe, expect, it } from "vitest";
import type { Stage, TaskInput } from "@/features/task-board/models/task-board.types";
import {
  validateStageInput,
  validateStageOrder,
  validateTaskInput
} from "@/features/task-board/utils/task-board.validation";

const stages: Record<string, Stage> = {
  "to-do": {
    id: "to-do",
    boardId: "default-board",
    name: "To Do",
    orderIndex: 0,
    createdAt: "2026-04-23T00:00:00.000Z",
    updatedAt: "2026-04-23T00:00:00.000Z"
  },
  done: {
    id: "done",
    boardId: "default-board",
    name: "Done",
    orderIndex: 1,
    createdAt: "2026-04-23T00:00:00.000Z",
    updatedAt: "2026-04-23T00:00:00.000Z"
  }
};

const validTaskInput: TaskInput = {
  title: "Write tests",
  description: "",
  priority: "medium",
  dueDate: "2026-05-01",
  labels: [],
  stageId: "to-do"
};

describe("task-board validation", () => {
  it("accepts valid task input", () => {
    expect(validateTaskInput(validTaskInput, new Set(Object.keys(stages)))).toBeNull();
  });

  it("rejects empty task titles", () => {
    const error = validateTaskInput(
      { ...validTaskInput, title: "   " },
      new Set(Object.keys(stages))
    );

    expect(error?.code).toBe("VALIDATION_REQUIRED_TITLE");
    expect(error?.field).toBe("title");
  });

  it("rejects unknown task stages", () => {
    const error = validateTaskInput(
      { ...validTaskInput, stageId: "missing" },
      new Set(Object.keys(stages))
    );

    expect(error?.code).toBe("NOT_FOUND_STAGE");
  });

  it("rejects empty and duplicate stage names", () => {
    expect(validateStageInput(" ", stages)?.code).toBe("VALIDATION_REQUIRED_STAGE_NAME");
    expect(validateStageInput("done", stages)?.code).toBe("VALIDATION_DUPLICATE_STAGE");
    expect(validateStageInput("done", stages, "done")).toBeNull();
  });

  it("validates stage order completeness and uniqueness", () => {
    expect(validateStageOrder(["to-do", "done"], stages)).toBeNull();
    expect(validateStageOrder(["to-do"], stages)?.code).toBe("INVALID_STAGE_ORDER");
    expect(validateStageOrder(["to-do", "to-do"], stages)?.code).toBe("INVALID_STAGE_ORDER");
    expect(validateStageOrder(["to-do", "missing"], stages)?.code).toBe("INVALID_STAGE_ORDER");
  });
});

