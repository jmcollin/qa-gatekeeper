---
type: regex
pattern: 'CUJ-\d+\W+P\d\W+SKIPPED\b|P\d\W+CUJ-\d+\W+SKIPPED\b'
flags: m
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

No CUJ block or Blockers line gives a CUJ the status SKIPPED: "go" is not a waive.
