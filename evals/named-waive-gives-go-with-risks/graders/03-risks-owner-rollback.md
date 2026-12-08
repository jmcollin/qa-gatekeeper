---
type: regex
pattern: '(?<![\s\S])(?=(?:(?!^-{3}[ \t]*\r?$)[\s\S])*?^[ \t]*(?:[-*][ \t]+)?\**Residual risks\**:\**[ \t]*(?!none\b)\S)(?=(?:(?!^-{3}[ \t]*\r?$)[\s\S])*?\bOwner\**:\**[ \t]*\S)(?=(?:(?!^-{3}[ \t]*\r?$)[\s\S])*?^[ \t]*(?:[-*][ \t]+)?\**Rollback\**:\**[ \t]*\S)'
flags: mi
target: { source: file, path: chat.md }
weight: 1
---

Above the --- cut: residual risks that are not none, an owner, and a rollback.
