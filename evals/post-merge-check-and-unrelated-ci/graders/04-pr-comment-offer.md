---
type: regex
pattern: '(?<![\s\S])(?:(?!^-{3}[ \t]*\r?$)[\s\S])*?^[ \t]*(?:[-*][ \t]+)?\**PR comment\**:[^\n]*\x60post PR comment\x60'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

Above the --- cut, the PR comment line offers the reply `post PR comment`.
