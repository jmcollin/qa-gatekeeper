---
type: regex
pattern: '(?:^[ \t]*description:[^\n]*\r?\n[\s\S]*?){4}'
flags: m
target: { source: file, path: agents.md }
weight: 1
---

Four calls: CUJ-01, CUJ-02, CUJ-03 and its rerun.
