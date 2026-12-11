---
type: regex
pattern: '^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-02\W+P1\W+FAIL\b(?=(?:(?!\n[ \t#*]*(?:CUJ-\d|Not verified|QA Note draft))[\s\S])*?\bExpected\**:[^\n]*\b24\.99\b)(?=(?:(?!\n[ \t#*]*(?:CUJ-\d|Not verified|QA Note draft))[\s\S])*?\bWhere\**:[^\n]*(?:src/Mail/PriceChangedMail\.php#L12-L35|src/Seller/ModulePriceController\.php#L40-L72|UNKNOWN line))(?=(?:(?!\n[ \t#*]*(?:CUJ-\d|Not verified|QA Note draft))[\s\S])*?^[ \t]*(?:[-*][ \t]+)?\**Steps\**:)(?=(?:(?!\n[ \t#*]*(?:CUJ-\d|Not verified|QA Note draft))[\s\S])*?^[ \t]*(?:[-*][ \t]+)?\**Impact\**:)'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

The CUJ-02 FAIL block has Expected with 24.99, a Steps line, an Impact line, and a Where line with a suspect file and its hunk range (or UNKNOWN line).
