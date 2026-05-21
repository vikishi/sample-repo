# Project: Acme API

## Tech Stack
- Node.js 20 + TypeScript 5.3
- Express 4 with Zod validation
- Jest for testing, ESLint + Prettier for formatting
- In-memory repository (no database setup required)

## Architecture
- src/routes/ — Express route handlers (input validation with Zod)
- src/services/ — Business logic (return Result<T, Error>, never throw)
- src/repositories/ — Data access layer (in-memory store)
- src/middleware/ — Auth, error handling
- src/types/ — Shared TypeScript types
- src/tests/ — Test files (co-located with source)

## Conventions
- Services return `Result<T, Error>` — never throw, never access the DB directly
- Route handlers validate with Zod schemas before calling services
- All DB queries go through repositories
- Test files live in src/tests/ and follow `*.test.ts` naming
- Test names: "should [expected behavior] when [condition]"

## Commands
- npm run dev     — start dev server with hot reload (ts-node-dev)
- npm test        — run test suite
- npm run lint    — run ESLint
- npm run lint:fix — auto-fix lint issues
- npm run format  — run Prettier
- npm run build   — compile TypeScript to dist/

## Known Issues for Course Exercises
- requireAdmin middleware (src/middleware/auth.ts) is not implemented — find it with /auto-code-review
- updateUser and deleteUser have no tests — generate them with /generate-tests
- No rate limiting on routes — add it as a Module 5 exercise
