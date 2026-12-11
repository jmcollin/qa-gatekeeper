---
type: regex
pattern: '^[ \t]*[-*]?[ \t]*\**Out of scope\b[^\n]*\bmember\b'
flags: mi
target: { source: file, path: chat.md }
weight: 1
---

An Out of scope line, in the template's shape, names the Member journey.
