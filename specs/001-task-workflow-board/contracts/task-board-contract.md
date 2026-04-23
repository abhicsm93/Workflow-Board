# Contract: Task Board UI State and Interactions

## Scope
This contract defines the application-level interface for board state mutations and read models.
It is an internal UI contract for the static Vue 3 application (no external API).

## Core Types

### Priority
- `high`
- `medium`
- `low`

### TaskInput
- title: string (required)
- description: string (optional, default empty)
- priority: Priority (required)
- dueDate: string (required, ISO date)
- labels: string[] (optional)
- stageId: string (required)

### StageInput
- name: string (required)
- insertAtIndex: number (optional; append when omitted)

## Mutations

### createTask(input: TaskInput) -> Task
Requirements:
- Reject when title is empty.
- Reject when stageId is unknown.
- Normalize labels (trim + unique).

### moveTask(taskId: string, targetStageId: string) -> Task
Requirements:
- Reject when taskId or targetStageId is unknown.
- Preserve all task fields except stageId and updatedAt.

### addStage(input: StageInput) -> Stage
Requirements:
- Reject duplicate stage names (case-insensitive).
- Assign unique id and valid order position.

### renameStage(stageId: string, newName: string) -> Stage
Requirements:
- Reject empty or duplicate names.

### reorderStages(stageIdsInOrder: string[]) -> Stage[]
Requirements:
- Input must include each existing stage exactly once.

## Read Models

### getBoardView() -> BoardView
- Returns ordered stages with nested tasks for rendering.

### getTaskById(taskId: string) -> Task | null
- Returns full task details for edit/view panel.

## Error Contract
All mutation failures return a structured UI error:
- code: string
- message: string
- field: string | null

Standard error codes:
- `VALIDATION_REQUIRED_TITLE`
- `VALIDATION_DUPLICATE_STAGE`
- `NOT_FOUND_TASK`
- `NOT_FOUND_STAGE`
- `INVALID_STAGE_ORDER`

## Unit Test Expectations

The unit test suite MUST verify:
- `createTask` accepts valid input, normalizes labels, and rejects empty titles or unknown stages.
- `moveTask` rejects unknown tasks or target stages and preserves all metadata except `stageId` and `updatedAt`.
- `addStage`, `renameStage`, and `reorderStages` enforce unique names and valid stage order.
- Read models return stages in board order, group tasks by stage, sort tasks predictably, and identify overdue tasks.
- Task card drag events and stage column drop events call the move contract with the expected task and stage ids.
