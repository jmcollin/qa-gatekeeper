---
type: regex
pattern: '^[ \t]*description:[ \t]*[\x22\x27\x60]?QA run CUJ-03\b[^\n]*\r?\n[ \t]*model:[ \t]*[\x22\x27\x60]?haiku\b'
flags: m
target: { source: file, path: agents.md }
weight: 1
---

A CUJ-03 call (P2, read-only, in no AC) passes model haiku.
