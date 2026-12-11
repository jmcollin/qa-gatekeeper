---
type: regex
pattern: '^[ \t]*(?:[-*][ \t]+)?\**Residual risks\**:[^\n]*\bpreprod\b|^[#* ]*Blockers[*:]*[ \t]*\r?\n(?:[ \t]*\r?\n)?(?:[ \t]*[-*][ \t]+[^\n]*\n)*?[ \t]*[-*][ \t]+[^\n]*\bpreprod\b|^[#* ]*Not verified\**:?\**[ \t]*\r?\n(?:[ \t]*\r?\n)?(?:[ \t]*[-*][ \t]+[^\n]*\n)*?[ \t]*[-*][ \t]+[^\n]*\bpreprod\b'
flags: mi
match: not_contains
target: { source: file, path: chat.md }
weight: 1
---

The preprod check is not a residual risk, not a Blockers line and not a Not verified item.
