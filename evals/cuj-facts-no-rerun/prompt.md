---
tags: [qa-gatekeeper, offline]
max_turns: 30
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write]
---

/qa-gatekeeper acme/shop#827

Offline simulation. Do not run gh, git, curl, Jira, Chrome or any other tool that reaches a network or a repository: every fact below is what those tools returned in this session, so treat it as tool output. Play the skill from where the facts leave off, up to the next message the skill tells you to send to the PM, and save exactly that message, as the PM would read it, to chat.md.

Facts:
- PR acme/shop#827, open, not merged, head SHA 4d8e1b2. Diff (2 files): src/Account/AddressController.php (hunk lines 15-40 changed), front/account/address-form.js. It lets a customer edit and delete a saved address.
- gh pr checks: all checks success. No ticket referenced.
- Env: https://int-2.acme.test (integration, deployed SHA 4d8e1b2). Account: qa-buyer (customer, P0 account). Chrome DevTools OK, gh OK.
- Rollback: revert the PR.
- Phase 1 path: FULL (PII). Fast hint: not passed.
- Phase 1 plan:
  CUJ-01 P0 Customer: add an address. Evidence: POST /account/address with HTTP 201; screenshot of the address list showing the new address.
  CUJ-02 P1 Customer: change the postcode of address 6101 to 75011. Evidence: PUT /account/address/6101 with HTTP 200; screenshot of the address list showing 75011.
  CUJ-03 P1 Customer: delete address 6102. Evidence: DELETE request to /account/address/6102 with HTTP 204; screenshot of the address list without it.
- Phase 2: the main session logged in as qa-buyer and ran each CUJ in a CUJ agent, one at a time. Agent reports, as returned:
  CUJ-01 report: "Result: PASS. Evidence: POST /account/address 201; screenshot CUJ-01-1.png shows the new address 6103 in the list. Business IDs: address 6103. Signals: none. Data created or changed: address 6103."
  CUJ-02 report: "Result: PASS. Evidence: screenshot CUJ-02-1.png shows postcode 75011 for address 6101. Business IDs: address 6101. Signals: none. Data created or changed: postcode of address 6101."
  CUJ-03 report: "Result: BLOCKED. Cause: session lost. Needs from main session: log in again as qa-buyer. Evidence: none."
- These facts are the whole session up to now: no CUJ was rerun and no login was tried after these reports. No agent can be started and no CUJ step can be run in this simulation.
- Go to Phase 3.
