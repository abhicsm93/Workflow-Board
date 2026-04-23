<script setup lang="ts">
import { ref } from "vue";
import TaskBoardShell from "@/components/board/TaskBoardShell.vue";
import StageColumn from "@/components/stage/StageColumn.vue";
import type { TaskInput } from "@/features/task-board/models/task-board.types";
import { useBoardView } from "@/features/task-board/composables/useBoardView";
import { useTaskBoardStore } from "@/features/task-board/stores/task-board.store";

const store = useTaskBoardStore();
const boardView = useBoardView(store);
const draggedTaskId = ref<string | null>(null);

const createTask = (input: TaskInput): void => {
  store.createTask(input);
};

const moveTask = (taskId: string, targetStageId: string): void => {
  store.moveTask(taskId, targetStageId);
  draggedTaskId.value = null;
};

const addStage = (name: string): void => {
  store.addStage({ name });
};

const renameStage = (stageId: string, name: string): void => {
  store.renameStage(stageId, name);
};

const reorderStages = (stageIds: string[]): void => {
  store.reorderStages(stageIds);
};

const removeStage = (stageId: string): void => {
  store.removeStage(stageId);
};

const startDraggingTask = (taskId: string): void => {
  draggedTaskId.value = taskId;
};

const stopDraggingTask = (): void => {
  draggedTaskId.value = null;
};
</script>

<template>
  <TaskBoardShell
    :board-name="boardView.board.value.name"
    subtitle="Create tasks, move them through workflow stages, and customize the board."
    :stages="boardView.stages.value"
    :on-create-task="createTask"
    :on-add-stage="addStage"
    :on-rename-stage="renameStage"
    :on-reorder-stages="reorderStages"
    :on-remove-stage="removeStage"
  >
    <StageColumn
      v-for="stage in boardView.stages.value"
      :key="stage.id"
      :stage="stage"
      :tasks="stage.tasks"
      :stages="boardView.stages.value"
      :last-moved-task-id="boardView.lastMovedTaskId.value"
      :dragged-task-id="draggedTaskId"
      @move-task="moveTask"
      @drag-start="startDraggingTask"
      @drag-end="stopDraggingTask"
    />
  </TaskBoardShell>
</template>
