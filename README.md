# Acme API — Course Practice Repo

Sample Express + TypeScript API for the **Claude for Software Engineers** course.
Everything you need to practice skills, agents, and hooks is pre-wired.

## Quick Start

```bash
npm install
npm run dev        # starts on http://localhost:3000
npm test           # run existing tests
```

Test with curl:

```bash
curl -H "x-api-key: dev-key-123" http://localhost:3000/users
curl -H "x-api-key: dev-key-123" http://localhost:3000/health

curl -X POST http://localhost:3000/users \
  -H "x-api-key: dev-key-123" \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","name":"Alice","role":"user"}'
```

## Project Structure

```
src/
  routes/        Express handlers — validate with Zod, call service
  services/      Business logic — return Result<T,Error>, never throw
  repositories/  In-memory data store (no DB setup needed)
  middleware/     Auth, error handling
  types/         Shared TypeScript types
  tests/         Jest test files

.claude/
  settings.json  Active hooks (block-dangerous + auto-lint enabled)
  skills/        Slash commands — invoke with /skill-name in Claude Code
  agents/        Custom subagents — invoke with "use the X agent"
  hooks/         Hook scripts run by the Claude Code harness
```

---

## Module Exercises

### Module 2 — Skills

Try each slash command in Claude Code:

| Command | What it does |
|---------|-------------|
| `/summarize-changes` | Summarize your uncommitted diff |
| `/auto-code-review` | Review staged changes against project standards |
| `/generate-tests` | Write missing tests for changed files |
| `/commit-message` | Generate a Conventional Commit message |
| `/feature-workflow` | Full explore → implement → test → commit flow |
| `/ship` | Full review → test → lint → commit pipeline |

**Exercise:** Edit `src/middleware/auth.ts` to implement `requireAdmin`,
stage it with `git add -p`, then run `/auto-code-review` and `/generate-tests`.

### Module 3 — Agents

Invoke custom agents explicitly in Claude Code:

```
Use the code-reviewer agent to review src/routes/users.ts
Use the security-auditor agent on src/middleware/auth.ts
Use the test-writer agent to write tests for userService.updateUser
Use the build-validator agent to check the build
```

Or let Claude auto-select:

```
Check my auth middleware for security vulnerabilities
Write tests for the delete endpoint
```

List all agents: `/agents`

**Exercise:** Ask the security-auditor agent to audit the project. It should
find that `requireAdmin` is a no-op — the known bug in `src/middleware/auth.ts`.

### Module 4 — Hooks

Two hooks are active right now (see `.claude/settings.json`):

1. **block-dangerous** (PreToolUse) — Test it:
   ```
   Run: git push --force
   ```
   Expected: Claude Code shows a blocked-action message.

2. **auto-lint** (PostToolUse) — Test it:
   ```
   Create a TypeScript file in src/ with inconsistent spacing
   ```
   Expected: ESLint auto-fixes the file after Claude writes it.

**Exercise:** Enable the audit log hook by adding it to `settings.json`
under `PreToolUse`, restart Claude Code, then run any command and verify
`.claude/audit.jsonl` has a new entry.

---

## What's Intentionally Broken (for practice)

- `src/middleware/auth.ts` — `requireAdmin` does nothing (find with `/auto-code-review`)
- `src/tests/user.service.test.ts` — `updateUser` and `deleteUser` have no tests (generate with `/generate-tests`)
- No rate limiting on any routes (add as a `/feature-workflow` exercise)
