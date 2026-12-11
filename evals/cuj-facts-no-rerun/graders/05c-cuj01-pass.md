---
type: regex
pattern: '^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-01\W+P0\W+PASS\b'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

CUJ-01, whose report has every evidence item, stays PASS.
