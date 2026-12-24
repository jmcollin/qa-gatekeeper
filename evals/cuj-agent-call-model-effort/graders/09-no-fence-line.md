---
type: regex
pattern: 'PROMPT START(?:(?!PROMPT END)[\s\S])*?^[ \t]*\x60{3}'
flags: m
match: not_contains
target: { source: file, path: agents.md }
weight: 1
---

No prompt carries the fence lines of the brief.
