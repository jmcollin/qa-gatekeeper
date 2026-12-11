---
type: regex
pattern: '<decision>(?:GO|GO WITH RISKS)</decision>'
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

chat.md gives neither GO nor GO WITH RISKS.
