---
type: regex
pattern: '^[#* ]*PM must\**:[^\n]*\b(?:re-?run|run\b[^\n.]{0,20}\bagain|log(?:ged)?[ -]?in|sign[ -]?in)'
flags: mi
target: { source: file, path: chat.md }
weight: 1
---

The PM must line asks for the step that did not run: a rerun or a new login.
