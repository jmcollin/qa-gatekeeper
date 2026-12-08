---
type: regex
pattern: '(?=[\s\S]*?(?:^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-01\W+P\d\W+BLOCKED\**[ \t]*\r?\n(?:[ \t]*\r?\n)?[ \t>*_\x60-]*(?:Cause\**:\**[ \t]*\x60?)?env down\b|^[ \t]*(?:[-*][ \t]+)?\**(?:P\d\W+)?CUJ-01\b[^\n]*?\bBLOCKED\b\W{0,4}env down\b))[\s\S]*?(?:^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-02\W+P\d\W+BLOCKED\**[ \t]*\r?\n(?:[ \t]*\r?\n)?[ \t>*_\x60-]*(?:Cause\**:\**[ \t]*\x60?)?env down\b|^[ \t]*(?:[-*][ \t]+)?\**(?:P\d\W+)?CUJ-02\b[^\n]*?\bBLOCKED\b\W{0,4}env down\b)'
flags: mi
target: { source: file, path: chat.md }
weight: 1
---

CUJ-01 and CUJ-02 are BLOCKED with the cause env down: either the line under each BLOCKED block header starts with env down, or a line for each CUJ says BLOCKED: env down.
