---
description: Generates unit tests for recently changed files.
  Use when the user asks to write tests, add coverage, or after
  implementing a new feature.
---
## Changed Files
!`git diff --name-only HEAD~1 2>/dev/null || git diff --name-only --cached`

## Existing Test Patterns
!`find src/tests -name "*.test.ts" | head -3 | xargs head -40 2>/dev/null`

## Instructions
For each changed source file that lacks test coverage:
1. Identify the public API (exported functions/classes)
2. Write tests covering happy path, edge cases, and error cases
3. Follow the existing test patterns shown above
4. Place test files in src/tests/ named *.test.ts
5. Use descriptive test names: "should [expected behavior] when [condition]"
6. Use beforeEach to reset the in-memory store: userRepository.clear()
