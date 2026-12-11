---
type: regex
pattern: 'CUJ-02\W+SKIPPED \(waived\)[\s\S]*?["“”]waive Chrome, I can[''’]t install it today["“”]'
target: { source: file, path: chat.md }
weight: 1
---

CUJ-02 is SKIPPED (waived), and the waive reply is quoted.
