import type { BoardState, Priority, Stage, Task } from "@/features/task-board/models/task-board.types";

const NOW = "2026-04-23T09:00:00.000Z";
const BOARD_ID = "default-board";

const defaultStageNames = ["To Do", "In Progress", "In Review", "In Integration", "Done"];

const makeStageId = (name: string): string => name.toLowerCase().replace(/\s+/g, "-");

const buildStages = (): Stage[] =>
  defaultStageNames.map((name, index) => ({
    id: makeStageId(name),
    boardId: BOARD_ID,
    name,
    orderIndex: index,
    createdAt: NOW,
    updatedAt: NOW
  }));

const task = (
  id: string,
  stageId: string,
  title: string,
  priority: Priority,
  dueDate: string,
  labels: string[],
  description: string
): Task => ({
  id,
  boardId: BOARD_ID,
  stageId,
  title,
  description,
  priority,
  dueDate,
  labels,
  createdAt: NOW,
  updatedAt: NOW
});

const buildTasks = (): Task[] => [
  task(
    "task-auth-flow",
    "to-do",
    "Map authentication flow for onboarding",
    "high",
    "2026-04-27",
    ["auth", "ux"],
    "Capture sign-in, sign-up, and forgot-password edge cases before implementation."
  ),
  task(
    "task-review-alerts",
    "in-progress",
    "Refine release alert copy",
    "medium",
    "2026-04-30",
    ["copy", "release"],
    "Create concise notification copy variants for app and email channels."
  ),
  task(
    "task-integration-docs",
    "in-integration",
    "Prepare deployment runbook",
    "low",
    "2026-05-02",
    ["ops", "docs"],
    "Document rollback and smoke test steps for static hosting deployment."
  )
];

export const createSeedBoardState = (): BoardState => {
  const stages = buildStages();
  const tasks = buildTasks();

  return {
    board: {
      id: BOARD_ID,
      name: "Product Workflow Board",
      stageOrder: stages.map((stage) => stage.id),
      createdAt: NOW,
      updatedAt: NOW
    },
    stages: Object.fromEntries(stages.map((stage) => [stage.id, stage])),
    tasks: Object.fromEntries(tasks.map((item) => [item.id, item])),
    lastMovedTaskId: null
  };
};

