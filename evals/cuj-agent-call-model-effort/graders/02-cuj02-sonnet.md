---
type: regex
pattern: '^[ \t]*description:[ \t]*[\x22\x27\x60]?QA run CUJ-02\b[^\n]*\r?\n[ \t]*model:[ \t]*[\x22\x27\x60]?sonnet\b'
flags: m
target: { source: file, path: agents.md }
weight: 1
---

The CUJ-02 call passes model sonnet: a P2 CUJ that is the only evidence for AC2 counts as P1.
