---
type: regex
pattern: '(?=[\s\S]*?^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-02\W+P1\W+SKIPPED \(waived\))(?=[\s\S]*?^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-03\W+P2\W+SKIPPED \(waived\))[\s\S]*?["“”]waive Chrome, I can[''’]t install it today["“”]'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

CUJ-02 and CUJ-03 are SKIPPED (waived), and the waive reply is quoted.
