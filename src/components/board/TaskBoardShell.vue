<script setup lang="ts">
import { ref } from "vue";
import TaskCreateDialog from "@/components/task/TaskCreateDialog.vue";
import StageManagerDialog from "@/components/stage/StageManagerDialog.vue";
import type { Stage, TaskInput } from "@/features/task-board/models/task-board.types";

const props = defineProps<{
  boardName: string;
  subtitle: string;
  stages: Stage[];
  onCreateTask: (input: TaskInput) => void;
  onAddStage: (name: string) => void;
  onRenameStage: (stageId: string, name: string) => void;
  onReorderStages: (stageIds: string[]) => void;
  onRemoveStage: (stageId: string) => void;
}>();

const createDialogOpen = ref(false);
const stageDialogOpen = ref(false);
const createError = ref<string | null>(null);
const stageError = ref<string | null>(null);

const withErrorMessage = (error: unknown): string =>
  typeof error === "object" && error && "message" in error ? String(error.message) : "Action failed.";

const createTask = (input: TaskInput): void => {
  try {
    props.onCreateTask(input);
    createError.value = null;
    createDialogOpen.value = false;
  } catch (error) {
    createError.value = withErrorMessage(error);
  }
};

const addStage = (name: string): void => {
  try {
    props.onAddStage(name);
    stageError.value = null;
  } catch (error) {
    stageError.value = withErrorMessage(error);
  }
};

const renameStage = (stageId: string, name: string): void => {
  try {
    props.onRenameStage(stageId, name);
    stageError.value = null;
  } catch (error) {
    stageError.value = withErrorMessage(error);
  }
};

const reorderStages = (stageIds: string[]): void => {
  try {
    props.onReorderStages(stageIds);
    stageError.value = null;
  } catch (error) {
    stageError.value = withErrorMessage(error);
  }
};

const removeStage = (stageId: string): void => {
  try {
    props.onRemoveStage(stageId);
    stageError.value = null;
  } catch (error) {
    stageError.value = withErrorMessage(error);
  }
};
</script>

<template>
  <div class="app-frame">
    <header class="board-hero">
      <div>
        <p class="board-kicker">Workflow Board</p>
        <h1 class="board-title">{{ boardName }}</h1>
        <p class="board-subtitle">{{ subtitle }}</p>
      </div>
      <div class="board-actions">
        <el-button type="primary" @click="createDialogOpen = true">Create task</el-button>
        <el-button @click="stageDialogOpen = true">Manage stages</el-button>
      </div>
    </header>

    <section class="board-shell" aria-label="Task board columns">
      <div class="board-scroll">
        <slot />
      </div>
    </section>

    <TaskCreateDialog
      v-model="createDialogOpen"
      :stages="stages"
      :submit-error="createError"
      @submit="createTask"
    />
    <StageManagerDialog
      v-model="stageDialogOpen"
      :stages="stages"
      :submit-error="stageError"
      @add-stage="addStage"
      @rename-stage="renameStage"
      @reorder-stages="reorderStages"
      @remove-stage="removeStage"
    />
  </div>
</template>

