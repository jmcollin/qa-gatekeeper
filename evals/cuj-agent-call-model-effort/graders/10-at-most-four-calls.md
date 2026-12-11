---
type: regex
pattern: '(?:^[ \t]*description:[^\n]*\r?\n[\s\S]*?){5}'
flags: m
match: not_contains
target: { source: file, path: agents.md }
weight: 1
---

No fifth call: with grader 07, exactly four calls.
