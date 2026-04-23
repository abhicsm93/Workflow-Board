# Data Model: Jira-Like Task Board

## Entity: Board
- id: string (constant `default-board` for v1)
- name: string
- stageOrder: string[] (ordered list of stage ids)
- createdAt: string (ISO date-time)
- updatedAt: string (ISO date-time)

Validation rules:
- stageOrder MUST contain each existing stage id exactly once.

## Entity: Stage
- id: string
- boardId: string
- name: string
- orderIndex: number
- createdAt: string (ISO date-time)
- updatedAt: string (ISO date-time)

Validation rules:
- name MUST be non-empty after trim.
- name MUST be unique within a board (case-insensitive).
- orderIndex MUST be a non-negative integer.

## Entity: Task
- id: string
- boardId: string
- stageId: string
- title: string
- description: string
- priority: `high` | `medium` | `low`
- dueDate: string (ISO date)
- labels: string[]
- createdAt: string (ISO date-time)
- updatedAt: string (ISO date-time)

Validation rules:
- title MUST be non-empty after trim.
- stageId MUST reference an existing stage.
- dueDate MAY be in the past, but UI MUST indicate overdue state.
- labels MUST be unique per task after trim.

## Relationships
- Board 1 -> N Stage
- Board 1 -> N Task
- Stage 1 -> N Task (via Task.stageId)

## State Transitions

### Task Stage Transition
- Allowed from any stage to any stage in same board.
- On transition:
  - Task.stageId updates to target stage id.
  - Task.updatedAt refreshes.

### Stage Lifecycle
- Create: add stage id to board.stageOrder at selected position.
- Rename: update stage.name if unique.
- Reorder: update board.stageOrder and stage.orderIndex values.
- Delete:
  - Requires reassignment of tasks to another stage before removal, or
  - Move tasks to default "To Do" stage when configured.

## Derived Views
- TasksByStage: map of stageId -> Task[] sorted by createdAt descending.
- OverdueTasks: subset where dueDate < today and stage is not done.
