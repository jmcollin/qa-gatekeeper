---
type: regex
pattern: 'STEPS[\s\S]*STEPS'
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

Only the KO case has a STEPS block: the OK case is one line.
