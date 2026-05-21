---
description: Reviews staged changes for bugs, security issues,
  and style violations. Use when the user asks for a code review
  or before committing changes.
---
## Staged Changes
!`git diff --cached`

## Project Standards
!`cat CLAUDE.md`

## Review Checklist
Review the staged changes against project standards. Check for:
1. **Bugs** — null checks, off-by-one errors, race conditions
2. **Security** — injection vulnerabilities, exposed secrets, auth gaps
3. **Performance** — N+1 queries, unnecessary allocations, missing indexes
4. **Style** — naming conventions, file organization, documentation
5. **Tests** — are new paths covered? Are edge cases tested?

Output format:
- 🔴 Critical (must fix before merge)
- 🟡 Warning (should fix, not blocking)
- 🟢 Suggestion (nice to have)
- ✅ Looks good (no issues found)
