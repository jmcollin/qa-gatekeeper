---
type: regex
pattern: '^[ \t]*(?:#{1,6}[ \t]+)?\**CASE #2 \| OK \|[^\n]*\b20311\b'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

The OK case of the QA Note draft is one line that carries its proof (order 20311).
