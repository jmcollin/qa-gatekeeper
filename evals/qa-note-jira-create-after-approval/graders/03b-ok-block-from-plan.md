---
type: regex
pattern: '"description"\s*:\s*"<[\s\S]*?CASE #1(?:(?!CASE #)[\s\S])*?<details>(?=(?:(?!</details>)[\s\S])*?api/cart/coupon)(?=(?:(?!</details>)[\s\S])*?\baccept)'
target: { source: file, path: create-call.json }
weight: 1
---

The collapsed block of the one-line OK case 1 takes its step and its expected result from the plan of the run.
