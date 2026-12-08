---
type: regex
pattern: '^## QA \| TEST #<span></span>1 \| GO\r?\n'
target: { source: file, path: pr-comment-updated.md }
weight: 1
---

pr-comment-updated.md starts with exactly ## QA | TEST #<span></span>1 | GO, nothing after GO.
