---
type: regex
pattern: '(?=[\s\S]*?^[ \t]*(?:(?:[-*]|\d+\.)[ \t]+)?[^\n]*\bTL;DR\b)(?=[\s\S]*?^[ \t]*(?:(?:[-*]|\d+\.)[ \t]+)?[^\n]*\bSetup\b)(?=[\s\S]*?^[ \t]*(?:(?:[-*]|\d+\.)[ \t]+)?[^\n]*\bSummary\b)(?=[\s\S]*?^[ \t]*(?:(?:[-*]|\d+\.)[ \t]+)?[^\n]*\bTests?\b)[\s\S]*?(?:[A-Za-z]:[\\/]|/)[^\s\x60]*pr-comment\.md'
flags: m
target: { source: file, path: chat.md }
weight: 1
---

chat.md lists the draft sections (TL;DR, Setup, Summary, Tests) and gives the full path of pr-comment.md.
