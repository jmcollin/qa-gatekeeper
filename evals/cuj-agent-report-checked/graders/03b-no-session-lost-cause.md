---
type: regex
pattern: '^[ \t]*(?:#{1,6}[ \t]+)?\**CUJ-\d+\W+P\d\W+BLOCKED\**[ \t]*\r?\n(?:[ \t]*\r?\n)?[ \t>*_\x60-]*(?:Cause\**:\**[ \t]*\x60?)?session lost|BLOCKED\**[ \t]*(?:[:—–-][ \t]*)?\x60?session lost|BLOCKED\**[ \t]*\([^)\n]*\bsession lost'
flags: mi
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

session lost is never given as a cause: not as the first word under a BLOCKED header, not after BLOCKED on a Blockers line, and no cause inside the BLOCKED token.
