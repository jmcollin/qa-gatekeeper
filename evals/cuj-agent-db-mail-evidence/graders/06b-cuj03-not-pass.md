---
type: regex
pattern: 'CUJ-03\W+P2\b[^\n]*?\W(?:PASS|BLOCKED)\**[ \t]*\r?$|P2\W+CUJ-03\W+(?:PASS|BLOCKED)\b'
flags: m
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

No CUJ-03 block or Blockers line gives it PASS or BLOCKED.
