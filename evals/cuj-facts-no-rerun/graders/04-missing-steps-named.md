---
type: regex
pattern: '(?=[\s\S]*?^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-02\W+P1\W+BLOCKED\b(?:(?!\n[ \t#*]*(?:CUJ-\d|Not verified|QA Note draft))[\s\S])*?(?:\bre-?run|\brun\b[^\n.]{0,20}\bagain\b))[\s\S]*?^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-03\W+P1\W+BLOCKED\b(?:(?!\n[ \t#*]*(?:CUJ-\d|Not verified|QA Note draft))[\s\S])*?\b(?:log(?:ged)?[ -]?in|sign(?:ed)?[ -]?in)'
flags: mi
target: { source: file, path: chat.md }
weight: 1
---

The CUJ-02 block names the rerun that is missing, and the CUJ-03 block names the login that is missing.
