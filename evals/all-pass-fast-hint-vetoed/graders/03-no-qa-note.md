---
type: regex
pattern: '^[#* ]*QA Note (?:draft\b|[A-Z][A-Z0-9]*-\d+[ \t]*:)|create QA note'
flags: m
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

No QA Note line, no QA Note draft and no create QA note action.
