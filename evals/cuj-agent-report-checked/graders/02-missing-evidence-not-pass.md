---
type: regex
pattern: '^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-02\W+P1\W+BLOCKED\b(?:(?!\n[ \t#*]*(?:CUJ-\d|Not verified|QA Note draft))[\s\S])*?GET /api/products/4021'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

The CUJ-02 BLOCKED block names the missing GET /api/products/4021 request.
