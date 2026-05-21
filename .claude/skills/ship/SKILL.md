---
description: Full pipeline — review, test, lint, commit, push, PR.
  Use after implementing a feature when ready to ship.
---
## Project Context
!`cat CLAUDE.md`

## Steps

1. **Self-Review** your implementation:
   - Check for bugs, edge cases, error handling
   - Verify naming conventions and code style
   - Fix any issues found

2. **Generate Tests**:
   - Create unit tests for all new functions
   - Place in src/tests/ as *.test.ts
   - Aim for >80% coverage on new code

3. **Run Tests**:
   - Execute: `npm test`
   - If failures: fix and re-run (max 3 attempts)
   - All tests must pass before continuing

4. **Lint & Format**:
   - Run: `npm run lint:fix`
   - Run: `npm run format`

5. **Security Scan**:
   - Check for hardcoded secrets or API keys
   - Verify auth middleware is applied on all protected routes
   - Block if critical issues found

6. **Commit**:
   - Stage changes: `git add -p` (review each hunk)
   - Generate message with /commit-message
   - Commit

7. **Report**:
   - Summarize what was done
   - List files changed
   - Note any follow-up items
