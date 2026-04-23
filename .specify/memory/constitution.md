<!--
Sync Impact Report
- Version change: 1.0.0 -> 1.1.0
- Modified principles:
  - III. Minimal Quality Gates -> III. Tested Quality Gates
- Added sections:
  - None
- Removed sections:
  - None
- Templates requiring updates:
  - UPDATED: .specify/templates/plan-template.md
  - NO CHANGE: .specify/templates/spec-template.md
  - UPDATED: .specify/templates/tasks-template.md
  - NO CHANGE: .specify/templates/constitution-template.md
- Follow-up TODOs:
  - None
-->
# HWI Constitution

## Core Principles

### I. Vue 3 Frontend Only
All application UI MUST be implemented with Vue 3. Framework changes or mixed UI frameworks are not allowed unless the constitution is amended.
Rationale: A single frontend framework keeps onboarding and maintenance minimal.

### II. Static Delivery Only
The app MUST build to static assets (HTML, CSS, JS) and run in a browser without a required backend runtime.
Rationale: Static hosting lowers operational complexity and cost.

### III. Tested Quality Gates
Every new code change MUST include appropriate automated test cases for the changed behavior.
All configured tests, type checks, lint checks, and builds MUST pass before implementation work is
considered complete. If automated tests are not yet configured, the change MUST add or configure a
fit-for-purpose test path before new feature code is accepted.
Rationale: New behavior needs executable proof, and passing checks prevent regressions from
accumulating silently.

### IV. Accessible and Responsive by Default
New UI work MUST be keyboard reachable, include basic semantic markup, and remain usable on common mobile and desktop widths.
Rationale: Baseline accessibility and responsiveness are core product quality requirements.

### V. Keep It Small and Clear
Implementations MUST prefer the simplest approach that satisfies current requirements; avoid speculative abstractions and unused dependencies.
Rationale: Simplicity improves maintainability and speeds iteration.

## Technical Constraints

- Primary stack MUST be Vue 3 with modern tooling (Vite recommended).
- The project MAY use Vue Router and Pinia only when required by feature scope.
- The deployment target MUST support static site hosting.
- Secrets MUST NOT be embedded in client code or committed configuration.

## Development Workflow

- Feature work MUST start from a specification and mapped tasks before implementation.
- Task lists for new code MUST include test implementation and test execution tasks.
- Pull requests MUST include a brief note confirming constitution compliance.
- Constitution compliance MUST be checked during planning and again before merge.

## Governance

This constitution is the source of truth for engineering standards in this repository.
Amendments require: (1) documented change, (2) rationale, and (3) impact review on templates and workflows.
Versioning policy follows semantic versioning for this document:
- MAJOR: breaking governance changes or principle removals/redefinitions.
- MINOR: new principle or materially expanded guidance.
- PATCH: wording clarifications and non-semantic refinements.
Compliance reviews are REQUIRED for all pull requests and planning artifacts.

**Version**: 1.1.0 | **Ratified**: 2026-04-23 | **Last Amended**: 2026-04-23
