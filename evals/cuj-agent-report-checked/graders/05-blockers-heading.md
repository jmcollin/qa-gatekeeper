---
type: regex
pattern: '(?<![\s\S])(?:(?!^-{3}[ \t]*\r?$)[\s\S])*?^[#* ]*Blockers[*:]*[ \t]*\r?\n(?:[ \t]*\r?\n)?(?:[ \t]*[-*][ \t]+[^\n]*\n)*?[ \t]*[-*][ \t]+[^\n]*\bCUJ-02\b[^\n]*\bBLOCKED\b'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

Above the --- cut, the Blockers heading is followed by a CUJ-02 BLOCKED line.
