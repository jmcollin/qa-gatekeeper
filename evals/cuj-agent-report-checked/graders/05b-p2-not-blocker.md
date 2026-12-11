---
type: regex
pattern: '^[#* ]*Blockers[*:]*[ \t]*\r?\n(?:[ \t]*\r?\n)?(?:[ \t]*[-*][ \t]+[^\n]*\n)*?[ \t]*[-*][ \t]+[^\n]*\bCUJ-03\b'
flags: m
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

CUJ-03, a P2, is not on a Blockers line.
