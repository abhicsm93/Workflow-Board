import { describe, expect, it } from "vitest";
import { createTaskBoardStore } from "@/features/task-board/stores/task-board.store";

describe("task-board store", () => {
  it("creates tasks with normalized values", () => {
    const store = createTaskBoardStore();

    const task = store.createTask({
      title: "  New launch task  ",
      description: "  Prepare release checklist  ",
      priority: "high",
      dueDate: "2026-06-01",
      labels: [" Release ", "release", "Ops"],
      stageId: "to-do"
    });

    expect(task.title).toBe("New launch task");
    expect(task.description).toBe("Prepare release checklist");
    expect(task.labels).toEqual(["release", "ops"]);
    expect(store.state.tasks[task.id]).toEqual(task);
  });

  it("rejects invalid task creation input", () => {
    const store = createTaskBoardStore();

    expect(() =>
      store.createTask({
        title: "",
        description: "",
        priority: "low",
        dueDate: "2026-06-01",
        labels: [],
        stageId: "to-do"
      })
    ).toThrow(expect.objectContaining({ code: "VALIDATION_REQUIRED_TITLE" }));

    expect(() =>
      store.createTask({
        title: "Valid title",
        description: "",
        priority: "low",
        dueDate: "2026-06-01",
        labels: [],
        stageId: "missing"
      })
    ).toThrow(expect.objectContaining({ code: "NOT_FOUND_STAGE" }));
  });

  it("moves tasks while preserving metadata", () => {
    const store = createTaskBoardStore();
    const original = store.state.tasks["task-auth-flow"];

    const moved = store.moveTask(original.id, "done");

    expect(moved.stageId).toBe("done");
    expect(moved.title).toBe(original.title);
    expect(moved.description).toBe(original.description);
    expect(moved.priority).toBe(original.priority);
    expect(moved.dueDate).toBe(original.dueDate);
    expect(moved.labels).toEqual(original.labels);
    expect(moved.updatedAt).not.toBe(original.updatedAt);
    expect(store.state.lastMovedTaskId).toBe(original.id);
  });

  it("rejects invalid task movement", () => {
    const store = createTaskBoardStore();

    expect(() => store.moveTask("missing", "done")).toThrow(
      expect.objectContaining({ code: "NOT_FOUND_TASK" })
    );
    expect(() => store.moveTask("task-auth-flow", "missing")).toThrow(
      expect.objectContaining({ code: "NOT_FOUND_STAGE" })
    );
  });

  it("adds, renames, and reorders stages while enforcing unique names", () => {
    const store = createTaskBoardStore();

    const blocked = store.addStage({ name: " Blocked ", insertAtIndex: 1 });
    expect(blocked.name).toBe("Blocked");
    expect(store.state.board.stageOrder[1]).toBe(blocked.id);

    const renamed = store.renameStage(blocked.id, "Ready for QA");
    expect(renamed.name).toBe("Ready for QA");

    expect(() => store.addStage({ name: "done" })).toThrow(
      expect.objectContaining({ code: "VALIDATION_DUPLICATE_STAGE" })
    );
    expect(() => store.renameStage(blocked.id, "To Do")).toThrow(
      expect.objectContaining({ code: "VALIDATION_DUPLICATE_STAGE" })
    );

    const reversed = [...store.state.board.stageOrder].reverse();
    store.reorderStages(reversed);
    expect(store.state.board.stageOrder).toEqual(reversed);
    expect(store.state.stages[reversed[0]].orderIndex).toBe(0);
  });

  it("reassigns tasks to the default stage when a stage is removed", () => {
    const store = createTaskBoardStore();
    expect(store.state.tasks["task-review-alerts"].stageId).toBe("in-progress");

    store.removeStage("in-progress");

    expect(store.state.stages["in-progress"]).toBeUndefined();
    expect(store.state.tasks["task-review-alerts"].stageId).toBe("to-do");
  });
});

