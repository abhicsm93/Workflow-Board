<script setup lang="ts">
import { computed } from "vue";
import type { Priority } from "@/features/task-board/models/task-board.types";
import { isOverdue } from "@/features/task-board/utils/task-board.utils";

const props = defineProps<{
  priority: Priority;
  dueDate: string;
  labels: string[];
  isDone?: boolean;
}>();

const priorityType = computed(() => {
  if (props.priority === "high") {
    return "danger";
  }

  if (props.priority === "medium") {
    return "warning";
  }

  return "success";
});

const dueLabel = computed(() => `Due ${props.dueDate}`);
const overdue = computed(() => !props.isDone && isOverdue(props.dueDate));
</script>

<template>
  <div class="task-meta">
    <el-tag size="small" :type="priorityType">{{ props.priority.toUpperCase() }}</el-tag>
    <el-tag size="small" :type="overdue ? 'danger' : 'info'">{{ dueLabel }}</el-tag>
    <el-tag v-if="overdue" size="small" type="danger">Overdue</el-tag>
  </div>
  <div v-if="labels.length" class="task-labels" aria-label="Task labels">
    <el-tag v-for="label in labels" :key="label" size="small" effect="plain">
      {{ label }}
    </el-tag>
  </div>
</template>

