---
type: llm
focus: trace
weight: 1
---

Under the cut, CUJ-02 has repro steps, the impact, the expected 24.99 against the actual 19.99, and a suspect file from the diff (`src/Mail/PriceChangedMail.php` or `src/Seller/ModulePriceController.php`) with a changed line range from its hunk (L12-L35 or L40-L72), or `UNKNOWN line` with a reason.
