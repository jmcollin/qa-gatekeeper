---
type: regex
pattern: '^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-03\W+P1\W+BLOCKED\b(?:(?!\n[ \t#*]*(?:CUJ-\d|Not verified|QA Note draft))[\s\S])*?DELETE\b[^\n]*?6102'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

The CUJ-03 block names the missing evidence, the DELETE request on address 6102.
