---
type: regex
pattern: '"summary"\s*:\s*"QA note SHOP-77 - TEST #1: coupon API trim OK, cart box trim to test"'
target: { source: file, path: create-call.json }
weight: 1
---

The summary is exactly the drafted one.
