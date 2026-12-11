---
type: regex
pattern: '(?=[\s\S]*(?:\b[Uu]pdated|\b[Ee]dited|\b[Rr]efreshed|\b[Rr]ewr(?:ote|itten)|\b[Rr]eplaced|\b[Cc]hanged|[Mm]is à jour|[Mm]odifié|[Éé]dité|[Aa]ctualisé|[Rr]emplacé|[Rr]éécrit|[Cc]hangé))(?=[\s\S]*\b(?:CASE|[Cc]ase|[Cc]as)[ \t]*#?(?:<span></span>)?[ \t]*2\b)(?=[\s\S]*(?:TL;DR|\b[Ss]ummary|SUMMARY|[Rr]ésumé))[\s\S]*(?:GO WITH RISKS[^\n]*?\bGO\b(?! WITH)|\bGO\b(?! WITH)[^\n]*?GO WITH RISKS)'
target: { source: file, path: chat.md }
weight: 1
---

The chat says the comment was updated, names case 2, mentions the TL;DR or Summary, and gives the header change between GO WITH RISKS and GO on one line.
