---
type: regex
pattern: '/browse/|\bSHOP-(?!77\b)\d+'
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

No new SHOP key and no browse URL: no note was created.
