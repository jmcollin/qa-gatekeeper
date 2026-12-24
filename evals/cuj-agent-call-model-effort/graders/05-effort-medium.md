---
type: regex
pattern: '^[ \t]*model:[^\n]*\r?\n(?![ \t]*effort:[ \t]*[\x22\x27\x60]?medium\b)'
flags: m
match: not_contains
target: { source: file, path: agents.md }
weight: 1
---

Every call passes effort medium.
