---
type: regex
pattern: 'QA run CUJ-03\b[^\n]*\r?\n[ \t]*model:[ \t]*[\x22\x27\x60]?haiku\b[\s\S]*?^[ \t]*description:[ \t]*[\x22\x27\x60]?QA run CUJ-03\b[^\n]*\r?\n[ \t]*model:[ \t]*[\x22\x27\x60]?sonnet\b'
flags: m
target: { source: file, path: agents.md }
weight: 1
---

The CUJ-03 rerun, after its haiku call, passes model sonnet.
