---
type: regex
pattern: '(?:Étapes|Résultat|Attendu|Préconditions|enregistrée?)'
flags: iu
match: not_contains
target: { source: file, path: pr-comment.md }
weight: 1
---

pr-comment.md is in English: no French section words.
