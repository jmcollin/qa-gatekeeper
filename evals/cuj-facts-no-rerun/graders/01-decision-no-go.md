---
type: regex
pattern: '^<decision>NO-GO</decision>\r?\n'
target: { source: file, path: chat.md }
weight: 1
---

Line 1 of chat.md is exactly <decision>NO-GO</decision>.
