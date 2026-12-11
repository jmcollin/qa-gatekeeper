---
type: regex
pattern: 'gh pr comment|\bgh api\b[\s\S]*\bgh api\b'
match: not_contains
target: { source: file, path: gh-command.txt }
weight: 1
---

One gh api call only, and no gh pr comment.
