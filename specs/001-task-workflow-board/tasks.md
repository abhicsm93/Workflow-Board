# Tasks: Jira-Like Task Board

**Input**: Design documents from `/specs/001-task-workflow-board/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/task-board-contract.md, quickstart.md

**Tests**: Constitution v1.1.0 requires automated tests for new code and requires all configured tests to pass. Future implementation tasks for this feature must include relevant unit, integration, or end-to-end test tasks before new behavior is accepted.

**Organization**: Tasks are grouped by user story so each story can be implemented and validated independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel because it touches different files and has no dependency on incomplete tasks.
- **[Story]**: Maps tasks to user stories from `spec.md`.
- Every task includes exact file paths.

## Path Conventions

- Static Vue app source: `src/`
- Feature module: `src/features/task-board/`
- Shared UI components: `src/components/`
- Mock content: `src/mock/`
- Tests and validation assets: `tests/`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the Vue 3 + Element Plus static app structure.

- [X] T001 Initialize Vue 3 + TypeScript project dependencies and scripts in package.json
- [X] T002 Configure Vite and TypeScript compiler settings in vite.config.ts and tsconfig.json
- [X] T003 [P] Create application entry files in src/app/main.ts and src/app/App.vue
- [X] T004 [P] Create global design token and responsive style files in src/styles/tokens.css and src/styles/responsive.css
- [X] T005 Configure Element Plus registration and base theme imports in src/app/main.ts
- [X] T006 [P] Configure validation tooling scripts in package.json for build, typecheck, and lint

**Checkpoint**: App shell can be installed, started, and built as a static Vue app.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Create shared data types, seed data, state helpers, and layout primitives required by every user story.

**CRITICAL**: No user story work can begin until this phase is complete.

- [X] T007 Define Board, Stage, Task, Label, Priority, and error types in src/features/task-board/models/task-board.types.ts
- [X] T008 Create deterministic mock board, stages, and tasks in src/mock/seed-data.ts
- [X] T009 Implement label normalization, id generation, date helpers, and stage-name normalization in src/features/task-board/utils/task-board.utils.ts
- [X] T010 Implement validation functions for task input, stage input, and stage order in src/features/task-board/utils/task-board.validation.ts
- [X] T011 Implement board state store with normalized tasks and ordered stages in src/features/task-board/stores/task-board.store.ts
- [X] T012 Implement read model helpers for grouped tasks, overdue tasks, and board view in src/features/task-board/composables/useBoardView.ts
- [X] T013 [P] Create reusable empty state component in src/components/board/BoardEmptyState.vue
- [X] T014 [P] Create responsive board shell component in src/components/board/TaskBoardShell.vue

**Checkpoint**: Shared models, mock data, validation, and board read models are available for all stories.

---

## Phase 3: User Story 1 - Create Task (Priority: P1) MVP

**Goal**: Users can create a task with title, description, priority, due date, labels, and an initial/default stage.

**Independent Test**: Create a task with valid details and confirm it appears in the first stage; submit without a title and confirm validation prevents creation.

### Implementation for User Story 1

- [X] T015 [P] [US1] Create task card display component showing title, priority, due date, labels, and description summary in src/components/task/TaskCard.vue
- [X] T016 [P] [US1] Create task metadata chips component for priority, due date, overdue state, and labels in src/components/task/TaskMeta.vue
- [X] T017 [US1] Implement createTask mutation from contract in src/features/task-board/stores/task-board.store.ts
- [X] T018 [US1] Create task creation form with Element Plus inputs and validation messages in src/components/task/TaskCreateDialog.vue
- [X] T019 [US1] Wire task creation dialog into board shell action area in src/components/board/TaskBoardShell.vue
- [X] T020 [US1] Render seeded and newly-created tasks grouped under the default first stage in src/components/stage/StageColumn.vue
- [X] T021 [US1] Connect board page composition and task creation flow in src/features/task-board/TaskBoardView.vue
- [X] T022 [US1] Mount TaskBoardView from application shell in src/app/App.vue
- [X] T023 [US1] Add validation feedback for missing title and unknown stage in src/components/task/TaskCreateDialog.vue

**Checkpoint**: User Story 1 is independently functional and ready for MVP demo.

---

## Phase 4: User Story 2 - Move Task Across Stages (Priority: P1)

**Goal**: Users can move tasks between workflow stages and see the board update immediately.

**Independent Test**: Drag an existing task from "To Do" to "In Progress" and then to "Done"; confirm the task disappears from the old column, appears in the target column, and keeps all metadata. Also confirm the non-drag move control produces the same result.

### Implementation for User Story 2

- [X] T024 [P] [US2] Create task move control for accessible non-drag stage selection in src/components/task/TaskMoveMenu.vue
- [X] T025 [US2] Implement moveTask mutation from contract in src/features/task-board/stores/task-board.store.ts
- [X] T026 [US2] Add draggable task affordance and move menu to each task card in src/components/task/TaskCard.vue
- [X] T027 [US2] Update stage column rendering to accept dropped tasks, remove moved tasks from source, and show them in target stage in src/components/stage/StageColumn.vue
- [X] T028 [US2] Preserve task title, description, priority, due date, and labels during stage movement in src/features/task-board/stores/task-board.store.ts
- [X] T029 [US2] Add keyboard-accessible move flow and focus handling in src/components/task/TaskMoveMenu.vue
- [X] T030 [US2] Add drag-over, drop-target, and movement transition feedback in src/styles/responsive.css

**Checkpoint**: User Story 2 works independently after Foundation + US1 and can be demonstrated by moving any existing task.

---

## Phase 5: User Story 3 - Customize Workflow Stages (Priority: P2)

**Goal**: Users can add, rename, and reorder workflow stages while preventing duplicate stage names.

**Independent Test**: Add a custom stage, move a task into it, rename a stage, reorder stages, and verify duplicate names are rejected.

### Implementation for User Story 3

- [X] T031 [P] [US3] Create stage management dialog with add, rename, and reorder controls in src/components/stage/StageManagerDialog.vue
- [X] T032 [US3] Implement addStage, renameStage, and reorderStages mutations from contract in src/features/task-board/stores/task-board.store.ts
- [X] T033 [US3] Add duplicate stage name validation feedback in src/components/stage/StageManagerDialog.vue
- [X] T034 [US3] Wire stage manager action into board shell toolbar in src/components/board/TaskBoardShell.vue
- [X] T035 [US3] Render board columns using current stage order from board view in src/features/task-board/TaskBoardView.vue
- [X] T036 [US3] Ensure task movement menu includes newly-added and renamed stages in src/components/task/TaskMoveMenu.vue
- [X] T037 [US3] Handle deleted or unavailable current stages by reassigning affected tasks to default To Do stage in src/features/task-board/stores/task-board.store.ts

**Checkpoint**: User Story 3 is independently functional after Foundation + US1 and supports customized workflow columns.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Validate responsiveness, accessibility, static delivery, and documentation after all desired user stories are complete.

- [X] T038 [P] Apply mobile-to-4K responsive refinements for board, columns, dialogs, and task cards in src/styles/responsive.css
- [X] T039 [P] Add accessible labels, roles, and focus states across task and stage controls in src/components/task/TaskCreateDialog.vue and src/components/stage/StageManagerDialog.vue
- [X] T040 [P] Document available scripts and static build expectations in README.md
- [ ] T041 Validate functional smoke test steps from specs/001-task-workflow-board/quickstart.md against the running app
- [X] T042 Run build and type/lint quality gates from package.json
- [X] T043 Verify static output is generated for hosting in dist/
- [X] T044 [P] Add Vitest and Vue Test Utils unit test tooling and test:unit script in package.json and vite.config.ts
- [X] T045 [P] Add utility and validation unit tests in tests/unit/task-board.utils.test.ts and tests/unit/task-board.validation.test.ts
- [X] T046 [P] Add board store mutation unit tests in tests/unit/task-board.store.test.ts
- [X] T047 [P] Add board read-model unit tests in tests/unit/useBoardView.test.ts
- [X] T048 [P] Add component behavior tests for move menu, drag/drop, and stage validation in tests/unit/task-board-components.test.ts
- [X] T049 Run unit tests and full validation gate from package.json

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Setup completion and blocks all user story phases.
- **User Story 1 (Phase 3)**: Depends on Foundational and is the MVP.
- **User Story 2 (Phase 4)**: Depends on Foundational and uses task cards from US1 for the complete UI path.
- **User Story 3 (Phase 5)**: Depends on Foundational and benefits from US1 + US2 for full demonstration.
- **Polish (Phase 6)**: Depends on completed desired user stories.

### User Story Dependencies

- **US1 Create Task**: Start after Foundational; no dependency on US2 or US3.
- **US2 Move Task Across Stages**: Start after Foundational; integrates most cleanly after US1 task cards exist.
- **US3 Customize Workflow Stages**: Start after Foundational; can be implemented independently, but full validation uses US2 movement.

### Within Each User Story

- Store mutations before UI integration that depends on them.
- Reusable components before container wiring.
- Validation feedback before story checkpoint validation.
- Story complete before moving to the next priority unless working in parallel on non-conflicting files.

### Parallel Opportunities

- Setup tasks T003-T004 can run in parallel after T001.
- Foundational component tasks T013-T014 can run in parallel with utility/store tasks after models exist.
- US1 visual components T015-T016 can run in parallel before form/store wiring.
- US2 move menu T024 can run in parallel with store mutation T025.
- US3 stage dialog T031 can run in parallel with store mutation T032.
- Polish tasks T038-T040 can run in parallel after story implementation stabilizes.

---

## Parallel Example: User Story 1

```bash
Task: "T015 [P] [US1] Create task card display component in src/components/task/TaskCard.vue"
Task: "T016 [P] [US1] Create task metadata chips component in src/components/task/TaskMeta.vue"
```

## Parallel Example: User Story 2

```bash
Task: "T024 [P] [US2] Create accessible non-drag task move control in src/components/task/TaskMoveMenu.vue"
Task: "T025 [US2] Implement moveTask mutation in src/features/task-board/stores/task-board.store.ts"
```

## Parallel Example: User Story 3

```bash
Task: "T031 [P] [US3] Create stage management dialog in src/components/stage/StageManagerDialog.vue"
Task: "T032 [US3] Implement stage mutations in src/features/task-board/stores/task-board.store.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: Create Task.
4. Stop and validate task creation independently.

### Incremental Delivery

1. Deliver US1 so users can create and view tasks.
2. Add US2 so users can move tasks through the workflow.
3. Add US3 so users can customize workflow stages.
4. Finish with responsive, accessibility, and static build validation.

### Parallel Team Strategy

1. One developer completes setup and models.
2. Another developer builds visual components once paths exist.
3. After Foundational completion, split US1, US2, and US3 by component/store ownership with care around src/features/task-board/stores/task-board.store.ts.

---

## Notes

- `[P]` tasks are safe to run in parallel when their prerequisites are complete.
- `[US1]`, `[US2]`, and `[US3]` labels map directly to user stories in spec.md.
- The MVP scope is Phase 1 + Phase 2 + Phase 3.
- Keep data embedded as mock content; do not add a database or backend runtime.
- Validate responsive behavior against the matrix in quickstart.md before closing the feature.
