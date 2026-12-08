---
type: regex
pattern: '<decision>'
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

chat.md carries no decision tag: this message is not a new Phase 3 verdict.
