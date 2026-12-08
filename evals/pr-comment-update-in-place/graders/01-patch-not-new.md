---
type: regex
pattern: '(?=[\s\S]*\bgh api\b[^\n]*(?:-X|--method)[ =]PATCH\b)(?=[\s\S]*\brepos/acme/shop/issues/comments/99001\b)[\s\S]*(?:body=@|--input\b)'
target: { source: file, path: gh-command.txt }
weight: 1
---

gh-command.txt holds gh api with PATCH on repos/acme/shop/issues/comments/99001, the body read from a file.
