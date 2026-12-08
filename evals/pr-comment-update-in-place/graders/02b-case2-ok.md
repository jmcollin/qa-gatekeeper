---
type: regex
pattern: '(?=[\s\S]*CASE #<span></span>2 \| OK\b)[\s\S]*\b5522\b'
target: { source: file, path: pr-comment-updated.md }
weight: 1
---

CASE #<span></span>2 is OK, with address 5522.
