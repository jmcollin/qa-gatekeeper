---
type: regex
pattern: '^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-01\W+P0\W+PASS\b(?:(?!\n[ \t#*]*(?:CUJ-\d|Not verified|QA Note draft))[\s\S])*?(?:(?:SELECT|shop_module)[^\n]*\b49\.99\b|\b49\.99\b[^\n]*(?:SELECT|shop_module))'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

CUJ-01 stays PASS and its block shows the SELECT result 49.99.
