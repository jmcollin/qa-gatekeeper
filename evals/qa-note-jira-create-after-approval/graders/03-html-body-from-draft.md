---
type: regex
pattern: '"description"\s*:\s*"<[\s\S]*TESTS[\s\S]*?CASE #1(?:(?!CASE #)[\s\S])*?\bOK\b(?:(?!CASE #)[\s\S])*?<details>(?:(?!CASE #)[\s\S])*?discount 10\.00(?:(?!CASE #)[\s\S])*?</details>(?:(?!CASE #)[\s\S])*?CASE #2(?:(?!<details>)[\s\S])*?TO TEST(?:(?!<details>)[\s\S])*?coupon box(?:(?!<details>)[\s\S])*$'
target: { source: file, path: create-call.json }
weight: 1
---

The description is HTML: CASE #1 OK with its result inside a <details> block, CASE #2 TO TEST with its step outside any <details> block.
