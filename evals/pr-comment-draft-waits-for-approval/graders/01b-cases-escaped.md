---
type: regex
pattern: 'CASE #<span></span>1[\s\S]*CASE #<span></span>2'
target: { source: file, path: pr-comment.md }
weight: 1
---

pr-comment.md has CASE #<span></span>1 and CASE #<span></span>2.
