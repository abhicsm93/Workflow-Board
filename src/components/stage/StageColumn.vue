<script setup lang="ts">
import { computed, ref } from "vue";
import BoardEmptyState from "@/components/board/BoardEmptyState.vue";
import TaskCard from "@/components/task/TaskCard.vue";
import type { Stage, Task } from "@/features/task-board/models/task-board.types";

const props = defineProps<{
  stage: Stage;
  tasks: Task[];
  stages: Stage[];
  lastMovedTaskId: string | null;
  draggedTaskId: string | null;
}>();

const emit = defineEmits<{
  moveTask: [taskId: string, targetStageId: string];
  dragStart: [taskId: string];
  dragEnd: [];
}>();

const dragDepth = ref(0);
const isDragOver = computed(() => Boolean(props.draggedTaskId) && dragDepth.value > 0);

const onDragEnter = (): void => {
  dragDepth.value += 1;
};

const onDragLeave = (): void => {
  dragDepth.value = Math.max(0, dragDepth.value - 1);
};

const onDrop = (event: DragEvent): void => {
  const taskId = props.draggedTaskId ?? event.dataTransfer?.getData("text/plain");
  if (taskId) {
    emit("moveTask", taskId, props.stage.id);
  }

  dragDepth.value = 0;
  emit("dragEnd");
};

const onDragEnd = (): void => {
  dragDepth.value = 0;
  emit("dragEnd");
};
</script>

<template>
  <section
    class="stage-column"
    :class="{ 'is-drag-over': isDragOver }"
    :aria-label="`${stage.name} tasks`"
    @dragenter.prevent="onDragEnter"
    @dragover.prevent
    @dragleave="onDragLeave"
    @drop.prevent="onDrop"
  >
    <header class="stage-header">
      <h2 class="stage-name">{{ stage.name }}</h2>
      <el-tag size="small" effect="plain">{{ tasks.length }}</el-tag>
    </header>

    <transition-group name="task-move" tag="div" class="task-list">
      <TaskCard
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        :stages="stages"
        :current-stage-name="stage.name"
        :moving="lastMovedTaskId === task.id"
        @move="(taskId, stageId) => emit('moveTask', taskId, stageId)"
        @drag-start="(taskId) => emit('dragStart', taskId)"
        @drag-end="onDragEnd"
      />
    </transition-group>

    <BoardEmptyState
      v-if="!tasks.length"
      title="No tasks here yet"
      description="Move a task into this stage or create a new one."
    />
  </section>
</template>
