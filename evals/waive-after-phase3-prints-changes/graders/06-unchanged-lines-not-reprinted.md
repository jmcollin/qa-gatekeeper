---
type: regex
pattern: 'post PR comment|TESTING ENVIRONMENT'
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

The unchanged PR comment line and the unchanged QA Note environment block are not printed again.
