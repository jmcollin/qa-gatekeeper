---
type: regex
pattern: '^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-\d+\W+P\d\W+FAIL\b|^[ \t]*[-*][ \t]+\**P\d\W+CUJ-\d+\W+FAIL\b'
flags: m
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

No CUJ block header and no Blockers line has the status FAIL.
