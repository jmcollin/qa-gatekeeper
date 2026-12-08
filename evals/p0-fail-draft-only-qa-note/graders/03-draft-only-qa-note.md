---
type: regex
pattern: '(?<![\s\S])(?:(?!^-{3}[ \t]*\r?$)[\s\S])*?^[ \t]*(?:[-*][ \t]+)?\**QA Note SHOP-90\**:[^\n]*\bnot created\b[^\n]*\b(?:Jira|Linear)\b'
flags: mi
target: { source: file, path: chat.md }
weight: 1
---

Above the --- cut, the QA Note line for SHOP-90 says not created, with a reason about Jira or Linear.
