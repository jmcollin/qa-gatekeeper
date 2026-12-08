---
type: regex
pattern: '(?<![\s\S])(?:[^\n]*\n){0,25}-{3}[ \t]*\r?$'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

At most 25 lines come before the first line that is exactly ---.
