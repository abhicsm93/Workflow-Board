<script setup lang="ts">
import { computed } from "vue";
import TaskMeta from "@/components/task/TaskMeta.vue";
import TaskMoveMenu from "@/components/task/TaskMoveMenu.vue";
import type { Stage, Task } from "@/features/task-board/models/task-board.types";

const props = defineProps<{
  task: Task;
  stages: Stage[];
  currentStageName: string;
  moving?: boolean;
}>();

const emit = defineEmits<{
  move: [taskId: string, stageId: string];
  dragStart: [taskId: string];
  dragEnd: [];
}>();

const isDoneStage = computed(() => props.currentStageName.toLowerCase() === "done");
const summary = computed(() => {
  const clean = props.task.description.trim();
  if (clean.length <= 160) {
    return clean;
  }

  return `${clean.slice(0, 157)}...`;
});

const onDragStart = (event: DragEvent): void => {
  event.dataTransfer?.setData("text/plain", props.task.id);
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = "move";
  }

  emit("dragStart", props.task.id);
};
</script>

<template>
  <article
    class="task-card"
    :class="{ 'is-moving': moving }"
    draggable="true"
    :aria-label="`Task: ${task.title}. Drag to another stage or use the move control.`"
    @dragstart="onDragStart"
    @dragend="emit('dragEnd')"
  >
    <div class="task-title-row">
      <h3 class="task-title">
        <span class="drag-handle" aria-hidden="true">Grip</span>
        {{ task.title }}
      </h3>
      <TaskMoveMenu
        :task-id="task.id"
        :current-stage-id="task.stageId"
        :stages="stages"
        @move="(taskId, stageId) => emit('move', taskId, stageId)"
      />
    </div>
    <p v-if="summary" class="task-description">{{ summary }}</p>
    <TaskMeta
      :priority="task.priority"
      :due-date="task.dueDate"
      :labels="task.labels"
      :is-done="isDoneStage"
    />
  </article>
</template>
