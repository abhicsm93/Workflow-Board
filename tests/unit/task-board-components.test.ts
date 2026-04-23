import { mount, shallowMount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import StageColumn from "@/components/stage/StageColumn.vue";
import StageManagerDialog from "@/components/stage/StageManagerDialog.vue";
import TaskCard from "@/components/task/TaskCard.vue";
import TaskMoveMenu from "@/components/task/TaskMoveMenu.vue";
import type { Stage, Task } from "@/features/task-board/models/task-board.types";

const stages: Stage[] = [
  {
    id: "to-do",
    boardId: "default-board",
    name: "To Do",
    orderIndex: 0,
    createdAt: "2026-04-23T00:00:00.000Z",
    updatedAt: "2026-04-23T00:00:00.000Z"
  },
  {
    id: "done",
    boardId: "default-board",
    name: "Done",
    orderIndex: 1,
    createdAt: "2026-04-23T00:00:00.000Z",
    updatedAt: "2026-04-23T00:00:00.000Z"
  }
];

const task: Task = {
  id: "task-1",
  boardId: "default-board",
  stageId: "to-do",
  title: "Drag me",
  description: "Move this task",
  priority: "medium",
  dueDate: "2026-05-01",
  labels: ["test"],
  createdAt: "2026-04-23T00:00:00.000Z",
  updatedAt: "2026-04-23T00:00:00.000Z"
};

const elementStubs = {
  ElButton: {
    emits: ["click"],
    template: `<button type="button" @click="$emit('click')"><slot /></button>`
  },
  ElDialog: {
    props: ["modelValue"],
    template: `<div><slot /><slot name="footer" /></div>`
  },
  ElForm: {
    template: `<form><slot /></form>`
  },
  ElFormItem: {
    props: ["error"],
    template: `<label><slot /><span class="error">{{ error }}</span></label>`
  },
  ElInput: {
    props: ["modelValue"],
    emits: ["update:modelValue", "change"],
    template: `
      <div>
        <input
          :value="modelValue"
          @input="$emit('update:modelValue', $event.target.value)"
          @change="$emit('change', $event.target.value)"
        />
        <slot name="append" />
      </div>
    `
  },
  ElOption: {
    props: ["label", "value"],
    template: `<option :value="value">{{ label }}</option>`
  },
  ElSelect: {
    name: "ElSelect",
    props: ["modelValue"],
    emits: ["change"],
    methods: {
      focus: vi.fn()
    },
    template: `<select :value="modelValue" @change="$emit('change', $event.target.value)"><slot /></select>`
  },
  ElTag: {
    template: `<span><slot /></span>`
  }
};

describe("task-board components", () => {
  it("emits an accessible move event when a different stage is selected", async () => {
    const wrapper = mount(TaskMoveMenu, {
      props: {
        taskId: "task-1",
        currentStageId: "to-do",
        stages
      },
      global: {
        stubs: elementStubs
      }
    });

    await wrapper.find("select").setValue("done");

    expect(wrapper.emitted("move")?.[0]).toEqual(["task-1", "done"]);
  });

  it("does not emit a move event for the current stage", async () => {
    const wrapper = mount(TaskMoveMenu, {
      props: {
        taskId: "task-1",
        currentStageId: "to-do",
        stages
      },
      global: {
        stubs: elementStubs
      }
    });

    await wrapper.find("select").setValue("to-do");

    expect(wrapper.emitted("move")).toBeUndefined();
  });

  it("emits drag start with a task id and writes drag payload", async () => {
    const setData = vi.fn();
    const wrapper = shallowMount(TaskCard, {
      props: {
        task,
        stages,
        currentStageName: "To Do"
      },
      global: {
        stubs: {
          TaskMeta: true,
          TaskMoveMenu: true
        }
      }
    });

    await wrapper.find("article").trigger("dragstart", {
      dataTransfer: {
        setData,
        effectAllowed: ""
      }
    });

    expect(wrapper.emitted("dragStart")?.[0]).toEqual(["task-1"]);
    expect(setData).toHaveBeenCalledWith("text/plain", "task-1");
  });

  it("moves a dragged task when dropped on a stage column", async () => {
    const wrapper = mount(StageColumn, {
      props: {
        stage: stages[1],
        tasks: [],
        stages,
        lastMovedTaskId: null,
        draggedTaskId: "task-1"
      },
      global: {
        stubs: {
          ...elementStubs,
          BoardEmptyState: true,
          TaskCard: true
        }
      }
    });

    await wrapper.find("section").trigger("drop");

    expect(wrapper.emitted("moveTask")?.[0]).toEqual(["task-1", "done"]);
    expect(wrapper.emitted("dragEnd")).toBeTruthy();
  });

  it("uses dropped data transfer payload when dragged state is unavailable", async () => {
    const wrapper = mount(StageColumn, {
      props: {
        stage: stages[1],
        tasks: [],
        stages,
        lastMovedTaskId: null,
        draggedTaskId: null
      },
      global: {
        stubs: {
          ...elementStubs,
          BoardEmptyState: true,
          TaskCard: true
        }
      }
    });

    await wrapper.find("section").trigger("drop", {
      dataTransfer: {
        getData: () => "task-from-transfer"
      }
    });

    expect(wrapper.emitted("moveTask")?.[0]).toEqual(["task-from-transfer", "done"]);
  });

  it("shows duplicate stage validation instead of emitting addStage", async () => {
    const wrapper = mount(StageManagerDialog, {
      props: {
        modelValue: true,
        stages,
        submitError: null
      },
      global: {
        stubs: elementStubs
      }
    });

    await wrapper.find("input").setValue("done");
    await wrapper.find("button").trigger("click");

    expect(wrapper.text()).toContain("Stage names must be unique.");
    expect(wrapper.emitted("addStage")).toBeUndefined();
  });
});

