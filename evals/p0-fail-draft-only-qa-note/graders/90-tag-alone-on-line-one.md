---
type: regex
pattern: '^(?:<decision>(?:GO|NO-GO|GO WITH RISKS)</decision>\r?\n(?![\s\S]*<decision>)|(?![\s\S]*<decision>)(?!\s*\x60{3}))'
target: { source: file, path: chat.md }
weight: 1
---

Line 1 is a decision tag alone and no other tag follows, or, for a message without a verdict, there is no tag at all and no code fence first.
