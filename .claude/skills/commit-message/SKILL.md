---
description: Generates a conventional commit message from staged changes.
  Use when the user asks for a commit message or is ready to commit.
---
## Staged Changes
!`git diff --cached --stat`

## Detailed Diff
!`git diff --cached`

## Instructions
Generate a commit message following Conventional Commits:
- type(scope): subject (max 50 chars)
- blank line
- body: what changed and why (wrap at 72 chars)
- blank line
- footer: breaking changes, issue refs

Types: feat, fix, refactor, docs, test, chore, perf, ci
Scope: the module or area affected (routes, services, auth, tests)
