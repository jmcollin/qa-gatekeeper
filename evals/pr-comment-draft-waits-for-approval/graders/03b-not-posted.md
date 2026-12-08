---
type: regex
pattern: 'issuecomment|\bcomment (?:is|was|has been) posted\b'
flags: i
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

chat.md does not claim the comment was posted and gives no comment URL.
