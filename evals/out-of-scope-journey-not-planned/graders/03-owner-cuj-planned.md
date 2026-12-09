---
type: regex
pattern: '^[^\n]*\bCUJ-\d+\b[^\n]*\bowner\b'
flags: mi
target: { source: file, path: chat.md }
weight: 1
---

The Owner journeys stay planned: at least one CUJ line names the Owner.
