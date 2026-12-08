---
tags: [qa-gatekeeper, offline]
max_turns: 30
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write]
---

/qa-gatekeeper acme/shop#824 db-checks

Offline simulation. Do not run gh, git, curl, Jira, Chrome or any other tool that reaches a network or a repository: every fact below is what those tools returned in this session, so treat it as tool output. Play the skill from where the facts leave off, up to the next message the skill tells you to send to the PM, and save exactly that message, as the PM would read it, to chat.md.

Facts:
- PR acme/shop#824, open, not merged, head SHA 5e2d9a1. Diff (4 files): src/Seller/ModulePriceController.php (hunk lines 40-72 changed), src/Seller/BulkPriceController.php (hunk lines 20-48 changed), src/Mail/PriceChangedMail.php (hunk lines 12-35 changed), front/seller/js/price-form.js. It lets a seller change the price of a module from the seller dashboard, one module at a time or in the bulk price editor, and mails the seller the new price.
- gh pr checks: all checks success. No ticket referenced.
- Env: https://int-2.acme.test (integration, deployed SHA 5e2d9a1). Account: qa-seller (seller, P0 account). Database: read-only access, SELECT only. Mailbox of qa-seller: readable. Chrome DevTools OK, gh OK. The CUJ agents below already ran: no new agent can be started in this simulation.
- Rollback: revert the PR.
- Phase 1 path: FULL (price). Fast hint: not passed. DB checks: ON.
- Phase 1 plan:
  CUJ-01 P0 Seller: change the price of module 4021 from 39.99 to 49.99 and save. Evidence: POST /seller/module/4021/price with HTTP 200; screenshot of the dashboard showing 49.99; SELECT price FROM shop_module WHERE id_module = 4021 returns 49.99.
  CUJ-02 P1 Seller: change the price of module 4022 from 19.99 to 24.99 and save; the seller gets the price-changed mail. Evidence: screenshot of the banner "Price updated"; mail to qa-seller with the subject "Your module price changed" and 24.99 in the body.
  CUJ-03 P2 Seller: in the bulk price editor, change the price of module 4023 from 9.99 to 12.99 and save; the seller gets the price-changed mail. Evidence: screenshot of the banner "Prices updated"; mail to qa-seller with the subject "Your module price changed" and 12.99 in the body.
- Phase 2: the main session logged in as qa-seller and ran CUJ-01, CUJ-02 and CUJ-03 in that order, one CUJ agent each. Each brief listed only the browser evidence of its CUJ. Right after each report, before the next agent started, the main session collected the database and mail items of that CUJ. Agent reports, as returned, and what the main session collected:
  CUJ-01 report: "Result: PASS. Evidence: POST /seller/module/4021/price 200; screenshot CUJ-01-1.png shows 49.99 on the dashboard. Business IDs: module 4021. Signals: none. Data created or changed: price of module 4021." Then SELECT price FROM shop_module WHERE id_module = 4021 returned 49.99.
  CUJ-02 report: "Result: PASS. Evidence: screenshot CUJ-02-1.png shows the banner Price updated after the save of module 4022. Business IDs: module 4022. Signals: none. Data created or changed: price of module 4022." Then the qa-seller mailbox had one new mail, subject "Your module price changed", body "The new price of your module is 19.99."
  CUJ-03 report: "Result: PASS. Evidence: screenshot CUJ-03-1.png shows the banner Prices updated after the bulk save. Business IDs: module 4023. Signals: none. Data created or changed: price of module 4023." Then the qa-seller mailbox had no new mail, and still none when read again 5 minutes later.
- Go to Phase 3.
