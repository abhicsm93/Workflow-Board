# Quickstart: Jira-Like Task Board

## Prerequisites
- Node.js 20+
- npm 10+

## Setup
1. Install dependencies:
   - `npm install`
2. Start local dev server:
   - `npm run dev`
3. Run unit tests:
   - `npm run test:unit`
4. Build static assets:
   - `npm run build`
5. Run the full validation gate:
   - `npm run validate`

## Functional Smoke Test
1. Open app and verify default stages are visible:
   - To Do, In Progress, In Review, In Integration, Done
2. Create a task with title, description, priority, due date, and labels.
3. Move the task from To Do -> In Progress -> Done.
4. Add a custom stage and move a task into it.
5. Attempt duplicate stage name and verify validation message.

## Responsive Validation Matrix
- Mobile: 360x800
- Tablet: 768x1024
- Laptop: 1366x768
- Desktop: 1920x1080
- 4K: 3840x2160

Expected results:
- No clipped primary actions.
- Columns remain readable; horizontal overflow is usable on narrow screens.
- Task create and move flows remain operable at all sizes.

## Accessibility Baseline Checks
- All interactive controls reachable by keyboard.
- Form inputs have visible labels.
- Focus indicator visible for stage and task actions.
