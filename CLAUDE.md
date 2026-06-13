# Raven — Claude Code Conventions

## E2E Testing

### Generating Tests
When asked to generate an e2e test for a user story:
1. Fetch the story from Notion using the Notion MCP
2. Read the acceptance criteria and the URL to test
3. Use the Playwright MCP to walk the UI at that URL
4. Generate a spec file in `/tests/e2e/` named after the story slug
5. Generate seed data that satisfies the story's preconditions

### File Naming
- Spec files: `/tests/e2e/<story-slug>.spec.ts`
- One spec file per user story, no exceptions

### Selectors
- Always use `data-testid` attributes
- Never use CSS classes, tag names, or text content as selectors
- Example: `page.getByTestId('login-submit-button')`

### Database Rules
- Tests always seed their own data in `beforeEach`
- Tests always clean up in `afterEach`
- Never assume any DB state exists before a test
- Never hardcode IDs — let the seed endpoint return them
- Never touch port 5432 — test DB runs on port 27018 (MongoDB)

### Seed / Cleanup
- Seed via POST to `http://localhost:3001/api/test/seed`
- Cleanup via POST to `http://localhost:3001/api/test/cleanup`
- The seed endpoint returns inserted document IDs — use these in your test

### Spec Template
```ts
import { test, expect } from '@playwright/test'
import { seedTestData, cleanupTestData } from '../helpers/db'

test.describe('<Story Name>', () => {
  let data: Record<string, string>

  test.beforeEach(async () => {
    data = await seedTestData('<story-slug>')
  })

  test.afterEach(async () => {
    await cleanupTestData('<story-slug>')
  })

  test('<acceptance criterion>', async ({ page }) => {
    await page.goto('http://localhost:5173<path>')
    // assertions here
  })
})
```

## Project Structure
- Frontend: `/src` (Vue 3 + Vite + Ionic)
- Backend: `/server` (Express + MongoDB)
- E2E tests: `/tests/e2e/`
- Test helpers: `/tests/helpers/`
