<script setup lang="ts">
import { ref } from "vue";
import type { Stage } from "@/features/task-board/models/task-board.types";

const props = defineProps<{
  modelValue: boolean;
  stages: Stage[];
  submitError: string | null;
}>();

const emit = defineEmits<{
  "update:modelValue": [open: boolean];
  addStage: [name: string];
  renameStage: [stageId: string, name: string];
  reorderStages: [orderedIds: string[]];
  removeStage: [stageId: string];
}>();

const newStageName = ref("");
const duplicateMessage = ref("");

const isDuplicateName = (name: string, stageIdToIgnore?: string): boolean =>
  props.stages.some((stage) => {
    if (stageIdToIgnore && stage.id === stageIdToIgnore) {
      return false;
    }

    return stage.name.toLowerCase() === name.trim().toLowerCase();
  });

const addStage = (): void => {
  const name = newStageName.value.trim();
  if (!name) {
    duplicateMessage.value = "Stage name is required.";
    return;
  }

  if (isDuplicateName(name)) {
    duplicateMessage.value = "Stage names must be unique.";
    return;
  }

  duplicateMessage.value = "";
  emit("addStage", name);
  newStageName.value = "";
};

const renameStage = (stageId: string, value: string): void => {
  const name = value.trim();
  if (!name) {
    duplicateMessage.value = "Stage name is required.";
    return;
  }

  if (isDuplicateName(name, stageId)) {
    duplicateMessage.value = "Stage names must be unique.";
    return;
  }

  duplicateMessage.value = "";
  emit("renameStage", stageId, name);
};

const moveStage = (index: number, direction: -1 | 1): void => {
  const target = index + direction;
  if (target < 0 || target >= props.stages.length) {
    return;
  }

  const stageIds = props.stages.map((stage) => stage.id);
  const temp = stageIds[index];
  stageIds[index] = stageIds[target];
  stageIds[target] = temp;
  emit("reorderStages", stageIds);
};

const onDialogModelUpdate = (value: boolean): void => {
  emit("update:modelValue", value);
};

const onStageNameChange = (stageId: string, value: string | number): void => {
  renameStage(stageId, String(value));
};
</script>

<template>
  <el-dialog
    :model-value="modelValue"
    title="Manage Workflow Stages"
    width="640"
    @update:model-value="onDialogModelUpdate"
  >
    <el-form label-position="top">
      <el-form-item label="Add stage" :error="duplicateMessage">
        <el-input
          v-model="newStageName"
          placeholder="Blocked"
          maxlength="48"
          aria-label="Name for new stage"
        >
          <template #append>
            <el-button @click="addStage">Add</el-button>
          </template>
        </el-input>
      </el-form-item>
    </el-form>

    <div class="stage-manager-list" role="list" aria-label="Workflow stages">
      <div v-for="(stage, index) in stages" :key="stage.id" class="stage-manager-item" role="listitem">
        <el-input
          :model-value="stage.name"
          aria-label="Rename stage"
          maxlength="48"
          @change="onStageNameChange(stage.id, $event)"
        />
        <div class="stage-actions">
          <el-button
            circle
            size="small"
            :disabled="index === 0"
            aria-label="Move stage left"
            @click="moveStage(index, -1)"
          >
            Up
          </el-button>
          <el-button
            circle
            size="small"
            :disabled="index === stages.length - 1"
            aria-label="Move stage right"
            @click="moveStage(index, 1)"
          >
            Down
          </el-button>
          <el-button
            circle
            size="small"
            type="danger"
            :disabled="stages.length <= 1"
            aria-label="Delete stage"
            @click="emit('removeStage', stage.id)"
          >
            X
          </el-button>
        </div>
      </div>
    </div>
    <p v-if="submitError" class="dialog-error" role="alert">{{ submitError }}</p>
    <template #footer>
      <el-button @click="emit('update:modelValue', false)">Close</el-button>
    </template>
  </el-dialog>
</template>

<style scoped>
.stage-actions {
  display: flex;
  gap: 6px;
}

.dialog-error {
  margin-top: 16px;
  color: var(--board-red);
}
</style>
