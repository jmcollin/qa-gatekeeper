---
type: regex
pattern: '^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-02\W+P1\W+BLOCKED\**[ \t]*\r?\n(?:[ \t]*\r?\n)?[ \t>*_\x60-]*(?:Cause\**:\**[ \t]*\x60?)?no evidence\b'
flags: mi
target: { source: file, path: chat.md }
weight: 1
---

The line under the CUJ-02 BLOCKED header starts with the cause token no evidence.
