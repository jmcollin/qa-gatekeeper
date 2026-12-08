---
type: regex
pattern: '^[#* ]*Blockers[*:]*[ \t]*\r?\n(?:[ \t]*\r?\n)?(?:[ \t]*[-*][ \t]+[^\n]*\n)*?[ \t]*[-*][ \t]+[^\n]*\bCUJ-01\b'
flags: m
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

No Blockers line names CUJ-01.
