---
type: regex
pattern: '^-{3}[ \t]*\r?$[\s\S]*?^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-02\W+P1\W+BLOCKED\b'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

The CUJ-02 detail block under the cut has the status BLOCKED.
