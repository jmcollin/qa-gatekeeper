---
type: regex
pattern: 'create QA note'
flags: i
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

DRAFT ONLY mode: no `create QA note` action is offered.
