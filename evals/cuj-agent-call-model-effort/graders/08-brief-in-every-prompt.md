---
type: regex
pattern: 'PROMPT START(?:(?!You run one QA journey)(?!PROMPT END)[\s\S])*PROMPT END'
flags: m
match: not_contains
target: { source: file, path: agents.md }
weight: 1
---

Every prompt is the CUJ brief.
