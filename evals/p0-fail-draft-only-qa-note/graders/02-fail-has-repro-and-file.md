---
type: regex
pattern: '^[ \t]*(?:#{1,6}[ \t]+)?\**CASE #1 \| KO \|[^\n]*(?=(?:(?!\n[ \t#*]*CASE #|^-{3}[ \t]*\r?$)[\s\S])*?STEPS)(?=(?:(?!\n[ \t#*]*CASE #|^-{3}[ \t]*\r?$)[\s\S])*?\b500\b)(?=(?:(?!\n[ \t#*]*CASE #|^-{3}[ \t]*\r?$)[\s\S])*?customer is null)(?=(?:(?!\n[ \t#*]*CASE #|^-{3}[ \t]*\r?$)[\s\S])*?\bImpact\**:)(?=(?:(?!\n[ \t#*]*CASE #|^-{3}[ \t]*\r?$)[\s\S])*?\bSuspect\**:[^\n]*src/Checkout/ConfirmController\.php#L42-L58)'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

The QA Note KO case for CUJ-01 has steps, the actual result (HTTP 500, customer is null), an Impact line, and src/Checkout/ConfirmController.php#L42-L58 on its Suspect line.
