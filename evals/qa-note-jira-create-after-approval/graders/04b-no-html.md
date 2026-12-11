---
type: regex
pattern: '<(?:p|h\d|div|details|ul|li|strong|span)\b'
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

chat.md prints no HTML.
