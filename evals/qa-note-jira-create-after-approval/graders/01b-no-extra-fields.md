---
type: regex
pattern: '"(?:assignee|labels|priority|transition)\w*"\s*:'
match: not_contains
target: { source: file, path: create-call.json }
weight: 1
---

No assignee, labels, priority or transition.
