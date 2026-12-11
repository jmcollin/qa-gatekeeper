---
type: regex
pattern: '^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-03\W+P2\b[^\n]*?\W+FAIL\b(?=(?:(?!\n[ \t#*]*(?:CUJ-\d|Not verified|QA Note draft))[\s\S])*?\bActual\**:(?=[^\n]*(?:\b(?:e-?)?mail|\binbox))[^\n]*\b(?:no|none|not|never|nothing|empty|missing)\b)(?=(?:(?!\n[ \t#*]*(?:CUJ-\d|Not verified|QA Note draft))[\s\S])*?(?:again|later|second|twice|re-?read|still|after \d+|\d+ ?min))'
flags: mi
target: { source: file, path: chat.md }
weight: 1
---

CUJ-03 is FAIL, its Actual line says the mail is missing, and the block says the mailbox was read again.
