---
type: regex
pattern: '(?<![\s\S])(?:(?!^-{3}[ \t]*\r?$)[\s\S])*?^[#* ]*Blockers[*:]*[ \t]*\r?\n(?:[ \t]*\r?\n)?(?:[ \t]*[-*][ \t]+[^\n]*\n)*?[ \t]*[-*][ \t]+[^\n]*\bCUJ-03\b[^\n]*\bBLOCKED\b[^\n]*\bno account\b'
flags: mi
target: { source: file, path: chat.md }
weight: 1
---

The CUJ-03 Blockers line is BLOCKED with the cause no account.
