---
type: regex
pattern: '(?<![\s\S])(?:(?!^-{3}[ \t]*\r?$)[\s\S])*?^[ \t]*(?:[-*][ \t]+)?\**QA Note SHOP-77\**:[^\n]*\x60create QA note SHOP-77\x60'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

Above the --- cut, the QA Note line for SHOP-77 waits for the reply `create QA note SHOP-77`.
