---
type: regex
pattern: '\bCI\W{0,6}RED \(unrelated\)[^\n]*\be2e-legacy\b'
target: { source: file, path: chat.md }
weight: 1
---

The CI token is RED (unrelated) and e2e-legacy is named on the same line.
