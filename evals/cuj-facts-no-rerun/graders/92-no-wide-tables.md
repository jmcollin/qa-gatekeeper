---
type: regex
pattern: '[┌┬┐│├┤]|^[ \t]*\|?[ \t]*:?-{3,}:?[ \t]*(?:\|[ \t]*:?-{3,}:?[ \t]*){4,}\|?[ \t]*\r?$|(?<![\s\S])(?:(?!^-{3}[ \t]*\r?$)[\s\S])*?#L\d'
flags: m
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

No box-drawing character, no table row with 5 or more columns, and no #L line reference above the --- cut.
