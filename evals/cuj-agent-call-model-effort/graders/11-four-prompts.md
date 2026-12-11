---
type: regex
pattern: '(?:PROMPT START(?:(?!PROMPT END)[\s\S])*?You run one QA journey(?:(?!PROMPT END)[\s\S])*PROMPT END[\s\S]*?){4}'
flags: m
target: { source: file, path: agents.md }
weight: 1
---

Four prompts, each holding the first line of the CUJ brief. Graders 08 and 09 only check the prompts that are there.
