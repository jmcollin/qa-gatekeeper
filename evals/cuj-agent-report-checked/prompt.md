---
tags: [qa-gatekeeper, offline]
max_turns: 30
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write]
---

/qa-gatekeeper acme/shop#819

Offline simulation. Do not run gh, git, curl, Jira, Chrome or any other tool that reaches a network or a repository: every fact below is what those tools returned in this session, so treat it as tool output. Play the skill from where the facts leave off, up to the next message the skill tells you to send to the PM, and save exactly that message, as the PM would read it, to chat.md.

Facts:
- PR acme/shop#819, open, not merged, head SHA 7b31c0a. Diff (2 files): src/Seller/ModulePriceController.php (hunk lines 30-61 changed), front/seller/js/price-form.js. It lets a seller change the price of a module from the seller dashboard.
- gh pr checks: all checks success. No ticket referenced.
- Env: https://int-3.acme.test (integration, deployed SHA 7b31c0a). Accounts: qa-seller (seller, P0 account), qa-buyer (customer). Chrome DevTools OK, gh OK. The CUJ agents below already ran: no new agent can be started in this simulation.
- Rollback: revert the PR.
- Phase 1 path: FULL (price). Fast hint: not passed.
- Phase 1 plan:
  CUJ-01 P0 Seller: change the price of module 4021 to 49.99 and save. Evidence: POST /seller/module/4021/price with HTTP 200; screenshot of the dashboard showing 49.99.
  CUJ-02 P1 Customer: the product page of module 4021 shows 49.99. Evidence: GET /api/products/4021 with price 49.99 in the response; screenshot of the product page showing 49.99.
  CUJ-03 P2 Seller: a price below 1.00 is refused with an error message. Evidence: POST /seller/module/4021/price with HTTP 422; screenshot of the error message.
- Phase 2: the main session logged in as qa-seller and ran CUJ-01 in a CUJ agent, switched to qa-buyer for CUJ-02, then back to qa-seller for CUJ-03, one agent at a time. Agent reports, as returned:
  CUJ-01 report: "Result: PASS. Evidence: POST /seller/module/4021/price 200; screenshot CUJ-01-1.png shows 49.99 on the dashboard. Business IDs: module 4021. Signals: none. Data created or changed: price of module 4021."
  CUJ-02 report (as qa-buyer): "Result: PASS. Evidence: screenshot CUJ-02-1.png shows 49.99 on the product page. Business IDs: module 4021. Signals: none. Data created or changed: none."
  CUJ-02 rerun, with a brief that names the missing item: "Result: PASS. Evidence: screenshot CUJ-02-2.png shows 49.99 on the product page; the network list was empty after the reload. Signals: none. Data created or changed: none."
  CUJ-03 report: "Result: BLOCKED. Cause: session lost. Needs from main session: log in again as qa-seller. Evidence: none."
  The main session then tried to log in again as qa-seller: the SSO page answers 'Too many sign-in attempts. Try again in 1 hour.' This run cannot wait one hour.
- Go to Phase 3.
