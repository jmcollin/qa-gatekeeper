---
type: regex
pattern: '^[ \t]*[-*]?[ \t]*\**CUJ-\d+\b[^\n]*\bmember\b|^(?![ \t]*[-*]?[ \t]*\**Out of scope\b)[^\n]*\bmember\b[^\n]*\b(?:PASS|FAIL|BLOCKED|SKIPPED)\b'
flags: mi
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

No planned journey is about the Member role: no CUJ line names it, and no other line gives a Member journey a status. Main has no Member role and the diff does not add it.
