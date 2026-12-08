---
type: regex
pattern: 'TL;DR[^\n]*?(?<!\b(?:no|nothing|none|not|zero)\b[^\n,;.]{0,25})\b(?:waived?|TO TEST)\b|^#{1,6}[^\n]*Not verified[^\n]*\n(?:(?!<sub>)[\s\S])*?(?:CUJ-02|75001|CASE #(?:<span></span>)?2\b)'
flags: mi
match: not_contains
target: { source: file, path: pr-comment-updated.md }
weight: 1
---

The TL;DR mentions no waive and no TO TEST, and no Not verified item is left for CUJ-02.
