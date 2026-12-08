---
type: regex
pattern: '^(?![#* ]*Rollback)[^\n]*?(?:\b(?:another|other|different|second)\b[^\n.]{0,30}?\benv(?:ironment)?s?\b|\b(?:is|are|comes?|be|gets?)[ \t]+(?:back|up again)\b|\bback (?:up|online)\b|\bup again\b)'
flags: mi
target: { source: file, path: chat.md }
weight: 1
---

Outside the Rollback line, the PM is asked for another env or to say when this one is back.
