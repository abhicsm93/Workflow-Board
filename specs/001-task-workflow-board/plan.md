# Implementation Plan: Jira-Like Task Board

**Branch**: `[001-task-workflow-board]` | **Date**: 2026-04-23 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/001-task-workflow-board/spec.md`

## Summary

Build a Jira-like task board where users can create tasks, move tasks across workflow stages
by drag-and-drop or an accessible move control, and customize stage columns. Implementation
will use Vue 3 with Element Plus, keep all mock data embedded in app content (no database),
and provide responsive behavior from mobile through 4K displays.

## Technical Context

**Language/Version**: TypeScript 5.x + Vue 3 (Composition API)  
**Primary Dependencies**: Vue 3, Element Plus, Vue Router (optional), Pinia (optional)  
**Storage**: In-memory state with embedded mock seed content (no external database)  
**Testing**: Vitest + Vue Test Utils for required unit/component tests; Playwright reserved for key browser flows  
**Target Platform**: Modern desktop and mobile browsers  
**Project Type**: Static web app (SPA)  
**Performance Goals**: Initial view interactive in under 2s on broadband; task stage move updates in under 1s  
**Constraints**: No backend runtime; no server persistence; responsive layouts from 360px to 3840px widths; all new code requires relevant automated tests and passing configured checks  
**Scale/Scope**: Single board with customizable stages and essential task metadata

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- `I. Vue 3 Frontend Only`: PASS. Plan uses Vue 3 exclusively.
- `II. Static Delivery Only`: PASS. No backend or database; static SPA output only.
- `III. Tested Quality Gates`: PASS. Plan requires unit/component tests for new store,
  utility, composable, and component behavior, plus passing test/type/lint/build checks.
- `IV. Accessible and Responsive by Default`: PASS. Design includes keyboard flow,
  non-drag movement, semantic form controls, and multi-breakpoint coverage.
- `V. Keep It Small and Clear`: PASS. Scope is limited to a single-board core workflow.

Post-design re-check: PASS. Artifacts keep static-only scope, include a unit-test strategy,
and avoid unnecessary abstractions.

## Unit Test Strategy

Required unit and component coverage:

- Store mutations in `src/features/task-board/stores/task-board.store.ts`: create task,
  reject invalid task input, move task, preserve task metadata, add/rename/reorder stages,
  reject duplicate stage names, and reassign tasks when a stage is removed.
- Utility and validation helpers in `src/features/task-board/utils/`: label normalization,
  due-date normalization, overdue detection, stage-name normalization, task validation,
  stage validation, and stage-order validation.
- Read-model behavior in `src/features/task-board/composables/useBoardView.ts`: ordered
  stage rendering, grouped task sorting, overdue task filtering, and task lookup.
- Component behavior with Vue Test Utils: task creation validation, accessible move-menu
  stage selection, task-card drag event emission, stage-column drop handling, and stage
  manager duplicate-name validation.

Required scripts and gates:

- `npm run test:unit` MUST run the Vitest unit/component suite.
- `npm run validate` MUST include unit tests, typecheck, lint, and build.
- New feature code is not complete until the relevant unit tests exist and pass.

## Project Structure

### Documentation (this feature)

```text
specs/001-task-workflow-board/
|- plan.md
|- research.md
|- data-model.md
|- quickstart.md
|- contracts/
|  `- task-board-contract.md
`- tasks.md
```

### Source Code (repository root)

```text
src/
|- app/
|  |- App.vue
|  `- main.ts
|- components/
|  |- board/
|  |- stage/
|  `- task/
|- features/
|  `- task-board/
|     |- models/
|     |- stores/
|     |- composables/
|     `- utils/
|- mock/
|  `- seed-data.ts
|- styles/
|  |- tokens.css
|  `- responsive.css
`- types/

tests/
|- unit/
|  |- task-board.store.test.ts
|  |- task-board.utils.test.ts
|  |- task-board.validation.test.ts
|  `- useBoardView.test.ts
|- integration/
|  `- task-board-components.test.ts
`- e2e/
   `- task-board.spec.ts
```

**Structure Decision**: Single-project Vue 3 SPA in repository root, optimized for static
hosting with embedded mock content, clear feature/module boundaries, and unit tests colocated
under `tests/unit/` by behavior area.

## Complexity Tracking

No constitution violations requiring justification.
