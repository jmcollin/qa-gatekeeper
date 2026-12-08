---
type: regex
pattern: '(?<!(?<![\s\S])(?:(?!^\x60{3})[\s\S])*(?:^\x60{3}[^\n]*\n(?:(?!^\x60{3})[\s\S])*^\x60{3}[^\n]*\n(?:(?!^\x60{3})[\s\S])*)*^\x60{3}[^\n]*\n(?:(?!^\x60{3})[\s\S])*)(?<!^(?:[^\x60\n]*\x60[^\x60\n]*\x60)*[^\x60\n]*\x60[^\x60\n]*)(?<!https?://[^\s)]*)#\d'
flags: m
match: not_contains
target: { source: file, path: pr-comment.md }
weight: 1
---

In pr-comment.md, outside code spans and URLs, no # is directly followed by a digit.
