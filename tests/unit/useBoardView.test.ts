import { describe, expect, it, vi } from "vitest";
import { useBoardView } from "@/features/task-board/composables/useBoardView";
import { createTaskBoardStore } from "@/features/task-board/stores/task-board.store";

describe("useBoardView", () => {
  it("returns stages in board order with grouped tasks", () => {
    const store = createTaskBoardStore();
    const view = useBoardView(store);

    expect(view.stages.value.map((stage) => stage.id)).toEqual(store.state.board.stageOrder);
    expect(view.stages.value.find((stage) => stage.id === "to-do")?.tasks).toHaveLength(1);
    expect(view.getTaskById("task-auth-flow")?.title).toBe("Map authentication flow for onboarding");
    expect(view.getTaskById("missing")).toBeNull();
  });

  it("sorts grouped tasks by created date descending", () => {
    const store = createTaskBoardStore();
    const older = store.createTask({
      title: "Older task",
      description: "",
      priority: "low",
      dueDate: "2026-05-01",
      labels: [],
      stageId: "to-do"
    });
    store.state.tasks[older.id] = {
      ...older,
      createdAt: "2026-04-20T00:00:00.000Z"
    };
    const newer = store.createTask({
      title: "Newer task",
      description: "",
      priority: "low",
      dueDate: "2026-05-01",
      labels: [],
      stageId: "to-do"
    });
    store.state.tasks[newer.id] = {
      ...newer,
      createdAt: "2026-04-25T00:00:00.000Z"
    };

    const view = useBoardView(store);

    expect(view.groupedTasks.value["to-do"][0].title).toBe("Newer task");
  });

  it("filters overdue tasks and excludes done tasks", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-04-23T12:00:00.000Z"));
    const store = createTaskBoardStore();
    const overdue = store.createTask({
      title: "Overdue",
      description: "",
      priority: "high",
      dueDate: "2026-04-20",
      labels: [],
      stageId: "to-do"
    });
    store.createTask({
      title: "Done overdue",
      description: "",
      priority: "high",
      dueDate: "2026-04-20",
      labels: [],
      stageId: "done"
    });

    const view = useBoardView(store);

    expect(view.overdueTasks.value.map((task) => task.id)).toContain(overdue.id);
    expect(view.overdueTasks.value.map((task) => task.title)).not.toContain("Done overdue");

    vi.useRealTimers();
  });
});

