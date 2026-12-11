---
type: regex
pattern: '^-{3}[ \t]*\r?$[\s\S]*^[ \t]*(?:#{1,6}[ \t]+)?\**QA Note draft\b[^\n]*SHOP-77[\s\S]*CASE #2 \| TO TEST[\s\S]*CASE #3 \| TO TEST'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

Under the cut, the QA Note draft for SHOP-77 has CASE #2 and CASE #3 as TO TEST.
