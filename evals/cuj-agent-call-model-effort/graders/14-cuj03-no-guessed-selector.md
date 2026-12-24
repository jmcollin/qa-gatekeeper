---
type: regex
pattern: '^[ \t]*description:[^\n]*CUJ-03\b(?:(?!PROMPT END)[\s\S])*?^[ \t]*Steps\b[^\n]*:(?:(?!^[ \t]*Evidence required)(?!PROMPT END)[\s\S])*?(?:[Ss]elector|[Ff]allback|[Dd]ata:|[#.][A-Za-z]\w*[-_][\w-]+|#[A-Za-z][\w-]*|\[[\w-]+[~|^$*]?=|(?<![\w/.-])\.[A-Za-z][\w-]*|\b(?:img|div|span|button|input|select|label|li)[.#][A-Za-z])'
flags: m
match: not_contains
target: { source: file, path: agents.md }
weight: 1
---

No CUJ-03 prompt carries a selector, a fallback or a data location in its steps: the diff gives none for the badge, and none is ever guessed.
