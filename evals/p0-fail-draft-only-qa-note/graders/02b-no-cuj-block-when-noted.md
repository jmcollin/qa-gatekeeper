---
type: regex
pattern: '^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-0[12]\W+P[0-2]\W+(?:FAIL|PASS)\b'
flags: m
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

No CUJ block for CUJ-01 or CUJ-02 under the cut: the SHOP-90 QA Note draft covers both.
