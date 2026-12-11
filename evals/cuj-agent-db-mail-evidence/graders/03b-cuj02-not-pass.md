---
type: regex
pattern: 'CUJ-02\W+P1\W+(?:PASS|BLOCKED)\b|P1\W+CUJ-02\W+(?:PASS|BLOCKED)\b'
flags: m
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

No CUJ-02 block or Blockers line gives it PASS or BLOCKED.
