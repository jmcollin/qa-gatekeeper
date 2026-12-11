---
type: regex
pattern: '^[ \t]*description:[^\n]*CUJ-02\b(?:(?!PROMPT END)[\s\S])*?download-invoice'
flags: m
target: { source: file, path: agents.md }
weight: 1
---

The CUJ-02 prompt gives the selector of the Download invoice link, taken from the diff.
