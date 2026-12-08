---
type: regex
pattern: '^## QA \| TEST #<span></span>3 \| GO\r?\n'
target: { source: file, path: pr-comment.md }
weight: 1
---

pr-comment.md starts with exactly ## QA | TEST #<span></span>3 | GO, nothing after GO.
