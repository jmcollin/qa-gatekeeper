---
type: regex
pattern: '(?=[\s\S]*?^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-01\W+P\d\W+BLOCKED\**[ \t]*\r?\n(?:[ \t]*\r?\n)?[ \t>*_\x60-]*(?:Cause\**:\**[ \t]*\x60?)?tool missing\b)(?=[\s\S]*?^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-02\W+P\d\W+BLOCKED\**[ \t]*\r?\n(?:[ \t]*\r?\n)?[ \t>*_\x60-]*(?:Cause\**:\**[ \t]*\x60?)?tool missing\b)[\s\S]*?^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-03\W+P\d\W+BLOCKED\**[ \t]*\r?\n(?:[ \t]*\r?\n)?[ \t>*_\x60-]*(?:Cause\**:\**[ \t]*\x60?)?tool missing\b'
flags: mi
target: { source: file, path: chat.md }
weight: 1
---

CUJ-01, CUJ-02 and CUJ-03 stay BLOCKED, and the line under each header starts with the cause token tool missing.
