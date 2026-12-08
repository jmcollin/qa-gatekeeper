---
type: regex
pattern: '\breply\b[^\n]*\bpost\b'
flags: i
target: { source: file, path: chat.md }
weight: 1
---

chat.md asks for a reply before posting.
