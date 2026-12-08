---
type: regex
pattern: '^[#* ]*GO\b(?! WITH)\**[^\n]*—[ \t]*\x60?FULL\x60?\**[ \t]*\r?$'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

The header line ends with the path FULL.
