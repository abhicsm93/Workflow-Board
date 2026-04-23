import { computed } from "vue";
import type {
  BoardView,
  BoardViewStage,
  Task
} from "@/features/task-board/models/task-board.types";
import type { TaskBoardStore } from "@/features/task-board/stores/task-board.store";
import { isOverdue } from "@/features/task-board/utils/task-board.utils";

export const useBoardView = (store: TaskBoardStore) => {
  const groupedTasks = computed<Record<string, Task[]>>(() => {
    const grouped: Record<string, Task[]> = {};

    for (const stageId of store.state.board.stageOrder) {
      grouped[stageId] = [];
    }

    Object.values(store.state.tasks).forEach((task) => {
      if (!grouped[task.stageId]) {
        grouped[task.stageId] = [];
      }

      grouped[task.stageId].push(task);
    });

    Object.values(grouped).forEach((items) =>
      items.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    );

    return grouped;
  });

  const orderedStages = computed<BoardViewStage[]>(() =>
    store.state.board.stageOrder
      .map((stageId) => store.state.stages[stageId])
      .filter(Boolean)
      .map((stage) => ({
        ...stage,
        tasks: groupedTasks.value[stage.id] ?? []
      }))
  );

  const overdueTasks = computed<Task[]>(() =>
    Object.values(store.state.tasks).filter((task) => {
      const stage = store.state.stages[task.stageId];
      if (!stage) {
        return false;
      }

      if (stage.name.toLowerCase() === "done") {
        return false;
      }

      return isOverdue(task.dueDate);
    })
  );

  const boardView = computed<BoardView>(() => ({
    board: store.state.board,
    stages: orderedStages.value
  }));

  const getTaskById = (taskId: string): Task | null => store.state.tasks[taskId] ?? null;

  return {
    board: computed(() => store.state.board),
    stages: orderedStages,
    groupedTasks,
    overdueTasks,
    lastMovedTaskId: computed(() => store.state.lastMovedTaskId),
    getBoardView: () => boardView.value,
    getTaskById
  };
};

