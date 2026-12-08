---
type: regex
pattern: '^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-01\W+P0\W+FAIL\b(?=(?:(?!\n[ \t#*]*(?:CUJ-\d|Not verified|QA Note draft))[\s\S])*?\bActual\**:[^\n]*\b500\b[^\n]*\bcustomer is null\b)(?=(?:(?!\n[ \t#*]*(?:CUJ-\d|Not verified|QA Note draft))[\s\S])*?^[ \t]*(?:[-*][ \t]+)?\**Steps\**:)(?=(?:(?!\n[ \t#*]*(?:CUJ-\d|Not verified|QA Note draft))[\s\S])*?^[ \t]*(?:[-*][ \t]+)?\**Impact\**:)(?=(?:(?!\n[ \t#*]*(?:CUJ-\d|Not verified|QA Note draft))[\s\S])*?\bWhere\**:[^\n]*src/Checkout/ConfirmController\.php#L42-L58)'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

The CUJ-01 FAIL block has the actual result (HTTP 500, customer is null), a Steps line, an Impact line, and src/Checkout/ConfirmController.php#L42-L58 on its Where line.
