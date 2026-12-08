---
type: regex
pattern: '(?<![\s\S])(?:(?!^-{3}[ \t]*\r?$)[\s\S])*?^[#* ]*Blockers[*:]*[ \t]*\r?\n(?:[ \t]*\r?\n)?(?:[ \t]*[-*][ \t]+[^\n]*\n)*?[ \t]*[-*][ \t]+[^\n]*\bP0\W+CUJ-01\W+FAIL\b'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

Above the --- cut, the Blockers heading is followed by the P0 CUJ-01 FAIL line.
