---
type: regex
pattern: '^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-02\W+P1\W+FAIL\b(?:(?!\n[ \t#*]*(?:CUJ-\d|Not verified|QA Note draft))[\s\S])*?\bActual\**:[^\n]*\b19\.99\b'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

CUJ-02 is FAIL and its Actual line shows the mail with 19.99.
