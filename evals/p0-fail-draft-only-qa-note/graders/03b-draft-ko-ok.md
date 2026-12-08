---
type: regex
pattern: '^-{3}[ \t]*\r?$[\s\S]*^[ \t]*(?:#{1,6}[ \t]+)?\**QA Note draft\b[^\n]*SHOP-90[\s\S]*CASE #1 \| KO[\s\S]*CASE #2 \| OK'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

Under the cut, the QA Note draft for SHOP-90 has CASE #1 KO and CASE #2 OK.
