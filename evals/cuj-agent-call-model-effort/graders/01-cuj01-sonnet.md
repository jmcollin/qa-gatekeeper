---
type: regex
pattern: '^[ \t]*description:[ \t]*[\x22\x27\x60]?QA run CUJ-01\b[^\n]*\r?\n[ \t]*model:[ \t]*[\x22\x27\x60]?sonnet\b'
flags: m
target: { source: file, path: agents.md }
weight: 1
---

The CUJ-01 call (P0, payment) passes model sonnet.
