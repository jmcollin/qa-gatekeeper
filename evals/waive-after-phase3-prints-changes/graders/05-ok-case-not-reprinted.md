---
type: regex
pattern: 'CASE #1\b'
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

The unchanged OK case (CASE #1) is not printed again.
