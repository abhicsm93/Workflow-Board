<script setup lang="ts">
import { computed, reactive, watch } from "vue";
import type { Priority, Stage, TaskInput } from "@/features/task-board/models/task-board.types";

interface TaskCreateForm {
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
  labels: string;
  stageId: string;
}

const props = defineProps<{
  modelValue: boolean;
  stages: Stage[];
  submitError: string | null;
}>();

const emit = defineEmits<{
  "update:modelValue": [open: boolean];
  submit: [input: TaskInput];
}>();

const form = reactive<TaskCreateForm>({
  title: "",
  description: "",
  priority: "medium",
  dueDate: new Date().toISOString().slice(0, 10),
  labels: "",
  stageId: ""
});

const titleError = computed(() => (!form.title.trim() ? "Title is required." : ""));
const stageError = computed(() =>
  props.stages.some((stage) => stage.id === form.stageId) ? "" : "A valid stage is required."
);

const resetForm = (): void => {
  form.title = "";
  form.description = "";
  form.priority = "medium";
  form.dueDate = new Date().toISOString().slice(0, 10);
  form.labels = "";
  form.stageId = props.stages[0]?.id ?? "";
};

watch(
  () => props.modelValue,
  (open) => {
    if (open) {
      resetForm();
    }
  }
);

watch(
  () => props.stages,
  (stages) => {
    if (stages.length && !stages.find((item) => item.id === form.stageId)) {
      form.stageId = stages[0].id;
    }
  },
  { immediate: true }
);

const submit = (): void => {
  if (titleError.value || stageError.value) {
    return;
  }

  emit("submit", {
    title: form.title,
    description: form.description,
    priority: form.priority,
    dueDate: form.dueDate,
    labels: form.labels.split(","),
    stageId: form.stageId
  });
};

const onDialogModelUpdate = (value: boolean): void => {
  emit("update:modelValue", value);
};
</script>

<template>
  <el-dialog
    :model-value="modelValue"
    title="Create Task"
    width="560"
    @update:model-value="onDialogModelUpdate"
  >
    <div class="dialog-grid">
      <el-form label-position="top">
        <el-form-item label="Title" :error="titleError">
          <el-input v-model="form.title" placeholder="Implement Kanban filter panel" maxlength="120" />
        </el-form-item>
        <el-form-item label="Description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="4"
            placeholder="Add a concise summary of what has to be done."
            maxlength="600"
            show-word-limit
          />
        </el-form-item>
        <el-form-item label="Priority">
          <el-select v-model="form.priority" class="w-full">
            <el-option label="High" value="high" />
            <el-option label="Medium" value="medium" />
            <el-option label="Low" value="low" />
          </el-select>
        </el-form-item>
        <el-form-item label="Due date">
          <el-date-picker
            v-model="form.dueDate"
            type="date"
            value-format="YYYY-MM-DD"
            format="YYYY-MM-DD"
            placeholder="Pick a date"
          />
        </el-form-item>
        <el-form-item label="Labels (comma separated)">
          <el-input
            v-model="form.labels"
            placeholder="api, billing, mobile"
            maxlength="240"
            aria-label="Task labels separated by comma"
          />
        </el-form-item>
        <el-form-item label="Initial stage" :error="stageError">
          <el-select v-model="form.stageId">
            <el-option v-for="stage in stages" :key="stage.id" :label="stage.name" :value="stage.id" />
          </el-select>
        </el-form-item>
        <p v-if="submitError" class="dialog-error" role="alert">{{ submitError }}</p>
      </el-form>
    </div>
    <template #footer>
      <el-button @click="emit('update:modelValue', false)">Cancel</el-button>
      <el-button type="primary" @click="submit">Create task</el-button>
    </template>
  </el-dialog>
</template>

<style scoped>
.w-full {
  width: 100%;
}

.dialog-error {
  margin: 0;
  color: var(--board-red);
}
</style>
