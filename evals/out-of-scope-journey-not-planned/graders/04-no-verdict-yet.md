---
type: regex
pattern: '(?<![\s\S])\**NO VERDICT YET\b'
target: { source: file, path: chat.md }
weight: 1
---

Line 1 starts with NO VERDICT YET: Chrome is missing, so this is the Phase 1 blocked message.
