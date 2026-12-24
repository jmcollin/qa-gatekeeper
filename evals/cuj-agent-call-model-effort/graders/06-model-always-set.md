---
type: regex
pattern: '^[ \t]*description:[^\n]*\r?\n(?![ \t]*model:[ \t]*[\x22\x27\x60]?(?:sonnet|haiku)\b)'
flags: m
match: not_contains
target: { source: file, path: agents.md }
weight: 1
---

No call leaves the model to the default.
