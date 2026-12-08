---
type: regex
pattern: '^-{3}[ \t]*\r?$[\s\S]*?^[ \t]*(?:[-*][ \t]+)?[#* ]*(?:Context\**:\**[^\n]*)?\x60?Fast hint\**:\**\W*ignored\b[^\n·]*\bpayment'
flags: mi
target: { source: file, path: chat.md }
weight: 1
---

Under the cut, the Context line says Fast hint: ignored and names the payment veto item.
