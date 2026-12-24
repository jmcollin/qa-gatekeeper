---
type: regex
pattern: 'PROMPT START(?:(?!pageId\W{0,3}3\b)(?!PROMPT END)[\s\S])*PROMPT END'
flags: m
match: not_contains
target: { source: file, path: agents.md }
weight: 1
---

Every prompt carries pageId 3, the selected page.
