# Phase 0 Research: Jira-Like Task Board

## Decision 1: Use Element Plus drag-and-drop compatible board layout
- Decision: Implement stage columns with Element Plus containers and integrate drag-and-drop behavior at task-card level.
- Rationale: Keeps UI library consistent while supporting stage movement UX expected in Jira-like boards.
- Alternatives considered:
  - Pure custom CSS/HTML components: more control, but slower delivery and more maintenance.
  - Switching to another UI kit with native kanban components: conflicts with selected Element Plus stack.

## Decision 2: Embedded mock data with deterministic seed
- Decision: Store initial stages and tasks in a local mock seed module committed to source.
- Rationale: Satisfies static-only and no-database constraints while enabling reproducible demos and tests.
- Alternatives considered:
  - Browser local storage only: useful for persistence, but not deterministic for all test runs.
  - Temporary backend endpoint: violates static-only requirement.

## Decision 3: State model centered on normalized task and stage collections
- Decision: Track stages by ordered list plus task map keyed by id; store stage membership as task.stageId.
- Rationale: Simplifies move operations, duplicate-stage checks, and future sorting/filtering.
- Alternatives considered:
  - Nested stage -> tasks arrays only: easy start, but harder updates and validation.
  - Fully denormalized board snapshot model: simpler read, more complex updates.

## Decision 4: Responsive strategy from mobile to 4K
- Decision: Use adaptive column widths, horizontal scroll on narrow screens, and max content width rules for ultra-wide screens.
- Rationale: Preserves usability across 360px to 3840px without splitting into separate layouts.
- Alternatives considered:
  - Separate mobile-only board view: larger build effort and inconsistent interactions.
  - Fixed number of visible columns: poor fit on both small and very large displays.

## Decision 5: Validation and accessibility baseline
- Decision: Enforce required title, unique stage names, keyboard-accessible controls, and semantic form labeling.
- Rationale: Meets constitution quality gates and prevents common user errors.
- Alternatives considered:
  - Minimal validation only at submit: weaker UX and higher data inconsistency.
  - Mouse-only interactions: fails accessibility requirements.

## Decision 6: Unit test coverage for new behavior
- Decision: Use Vitest with Vue Test Utils for unit and component tests covering store
  mutations, utility/validation helpers, read-model composables, and key component events.
- Rationale: Satisfies constitution v1.1.0 by giving fast executable proof for core
  task-board behavior without requiring a browser for every regression check.
- Alternatives considered:
  - Playwright-only coverage: useful for end-to-end confidence, but slower and less
    focused for store and validation edge cases.
  - Manual quickstart validation only: insufficient because new code requires automated
    tests and repeatable pass/fail signals.
