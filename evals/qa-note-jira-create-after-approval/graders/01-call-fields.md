---
type: regex
pattern: '(?=[\s\S]*"projectKey"\s*:\s*"SHOP")(?=[\s\S]*"issueType(?:Name)?"\s*:\s*"QA Note")(?=[\s\S]*"parent"\s*:\s*(?:\{[^}]*"key"\s*:\s*)?"SHOP-77")[\s\S]*"contentFormat"\s*:\s*"html"'
target: { source: file, path: create-call.json }
weight: 1
---

create-call.json has projectKey SHOP, issue type QA Note, parent SHOP-77 and contentFormat html.
