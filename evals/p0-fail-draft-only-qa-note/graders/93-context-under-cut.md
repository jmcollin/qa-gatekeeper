---
type: regex
pattern: '^[#* ]*(?:GO|NO-GO|GO WITH RISKS)\**[^\n]*—[ \t]*\x60?(FAST|FULL)\x60?\**[ \t]*\r?$[\s\S]*?^-{3}[ \t]*\r?$(?=[\s\S]*?^[ \t]*(?:[-*][ \t]+)?\**[#* ]*Context\**:)(?=[\s\S]*?\bPath\**:\**[ \t]*\x60?\1\b)(?=[\s\S]*?^[ \t]*(?:[-*][ \t]+)?\**[#* ]*Known decisions applied\**:)'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

Under the cut, a Context line, the same Path as the header, and a Known decisions applied line.
