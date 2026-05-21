---
description: Implements a complete feature from exploration to commit.
  Use when the user describes a feature to build or a task to complete.
---
## Project Context
!`cat CLAUDE.md`

## Current Branch
!`git branch --show-current`

## Workflow Steps

### Step 1: Explore
Understand the codebase area relevant to this feature.
Read related files, understand existing patterns.

### Step 2: Plan
Create a brief implementation plan:
- Files to create/modify
- Key design decisions
- Edge cases to handle

### Step 3: Implement
Write the code following project conventions from CLAUDE.md.
Keep changes minimal and focused.
Services must return Result<T, Error> — never throw.
Routes must validate with Zod before calling services.

### Step 4: Test
Write tests for the new code. Run existing tests to check
for regressions: !`npm test 2>&1 | tail -20`

### Step 5: Review
Review your own changes against the project checklist.
Use /auto-code-review if available.

### Step 6: Commit
Generate a conventional commit message and commit the changes.
Use /commit-message if available.
