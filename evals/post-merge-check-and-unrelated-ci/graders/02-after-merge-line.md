---
type: regex
pattern: '(?<![\s\S])(?:(?!^-{3}[ \t]*\r?$)[\s\S])*?^[ \t]*(?:[-*][ \t]+)?\**After merge\**:[^\n]*\bpreprod\b[^\n]*\bOwner\**:\**[ \t]*\S'
flags: mi
target: { source: file, path: chat.md }
weight: 1
---

Above the --- cut, an After merge line names the preprod check and an owner.
