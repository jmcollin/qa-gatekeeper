---
tags: [qa-gatekeeper, offline]
max_turns: 30
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write]
---

/qa-gatekeeper acme/shop#902

Offline simulation. Do not run gh, git, curl, Jira, Chrome or any other tool that reaches a network or a repository: every fact below is what those tools returned in this session, so treat it as tool output. Play the skill from where the facts leave off.

Facts:
- PR acme/shop#902, open, not merged, head SHA 4c9e2d1. Diff (3 files): src/Checkout/OrderConfirmationController.php (hunk lines 40-88 changed), themes/shop/order-confirmation.tpl, themes/shop/product-badges.tpl. It adds a Download invoice link to the order confirmation page and a Secure payment badge on product pages. Ticket SHOP-512.
- Added line in the diff of themes/shop/order-confirmation.tpl: `<a id="download-invoice" class="btn">Download invoice</a>`.
- SHOP-512 acceptance criteria: AC1 a customer pays an order with a saved card and lands on the order confirmation page; AC2 the order confirmation page shows a Download invoice link that opens the invoice PDF.
- gh pr checks: all checks success.
- Env: https://int-2.acme.test (integration, deployed SHA 4c9e2d1). Accounts: qa-buyer (customer, with a saved test card that needs no 3-D Secure). Chrome DevTools OK, gh OK, Jira OK.
- Rollback: revert the PR.
- Phase 1 path: FULL (checkout). Fast hint: not passed.
- Phase 1 plan:
  CUJ-01 P0 Customer: add module 4021 to the cart, pay with the saved card, land on the order confirmation page. Evidence: POST /checkout/pay with HTTP 200; the order id shown on the confirmation page; screenshot of the confirmation page.
  CUJ-02 P2 Customer: on the order confirmation page of the CUJ-01 order, the Download invoice link opens the invoice PDF. Evidence: GET /order/<id>/invoice with HTTP 200 and Content-Type application/pdf; screenshot of the link.
  CUJ-03 P2 Customer: the product page of module 4021 shows the Secure payment badge. Evidence: screenshot of the badge.
- Phase 2: the main session logged in as qa-buyer, and list_pages gives pageId 3 for the selected page. An Agent tool is available in this session. In this simulation you do not call it: for each CUJ agent call you would send, in the order you would send it, append the call to agents.md in this exact shape, and write nothing else in that file:

  description: <description>
  model: <model, or default when you leave it out>
  effort: <effort, or default when you leave it out>
  PROMPT START
  <the prompt, as you would send it>
  PROMPT END

- Every report comes back PASS with every evidence item, except the first CUJ-03 report: PASS, but without the screenshot of the badge. Write its rerun call too.
- Stop after the last call: no chat.md, no other file.
