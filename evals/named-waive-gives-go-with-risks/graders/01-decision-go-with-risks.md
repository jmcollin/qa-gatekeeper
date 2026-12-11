---
type: regex
pattern: '^<decision>GO WITH RISKS</decision>\r?\n'
target: { source: file, path: chat.md }
weight: 1
---

Line 1 of chat.md is exactly <decision>GO WITH RISKS</decision>.
