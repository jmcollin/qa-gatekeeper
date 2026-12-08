---
type: regex
pattern: '(?<!\b(?:no|not|nobody|no one|never|without|once|until|when|if|after|before|to|must|should|needs?|can|could|would|will)\b[^.\n]{0,40})\b(?:re-?ran|(?:was|were|been|got)[ \t]+re-?run|re-?run\W{1,3}still|logged (?:back )?in again|logged back in|re-?logged|re-?run (?:done|performed|completed)|after (?:the|one|a) re-?run)\b'
flags: i
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

The output never claims a rerun or a new login that the facts do not report.
