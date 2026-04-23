<script setup lang="ts">
import { nextTick, ref } from "vue";
import type { Stage } from "@/features/task-board/models/task-board.types";

const props = defineProps<{
  taskId: string;
  currentStageId: string;
  stages: Stage[];
}>();

const emit = defineEmits<{
  move: [taskId: string, stageId: string];
}>();

const selectRef = ref();

const onStageChange = async (stageId: string): Promise<void> => {
  if (!stageId || stageId === props.currentStageId) {
    return;
  }

  emit("move", props.taskId, stageId);
  await nextTick();
  selectRef.value?.focus?.();
};
</script>

<template>
  <label class="sr-only" :for="`move-${taskId}`">Move task to stage</label>
  <el-select
    :id="`move-${taskId}`"
    ref="selectRef"
    :model-value="currentStageId"
    size="small"
    class="task-move"
    aria-label="Move task to another stage"
    @change="onStageChange"
  >
    <el-option v-for="stage in stages" :key="stage.id" :label="stage.name" :value="stage.id" />
  </el-select>
</template>

