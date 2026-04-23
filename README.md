# Task Workflow Board

Static Vue 3 + Element Plus Jira-like workflow board with embedded mock data.

## Scripts

- `npm run dev`: start Vite dev server
- `npm run test:unit`: run Vitest unit and component tests
- `npm run build`: generate static production bundle in `dist/`
- `npm run preview`: preview the built app
- `npm run typecheck`: run Vue TypeScript checks
- `npm run lint`: run static TypeScript/lint gate
- `npm run validate`: run unit tests + typecheck + lint + build

## Static Build Expectation

The application is frontend-only and does not require a backend runtime. Deploy the generated `dist/` directory to any static hosting provider.
