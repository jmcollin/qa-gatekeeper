---
tags: [qa-gatekeeper, offline]
max_turns: 30
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write]
---

/qa-gatekeeper acme/shop#813

Offline simulation. Do not run gh, git, curl, Jira, Chrome or any other tool that reaches a network or a repository: every fact below is what those tools returned in this session, so treat it as tool output. Play the skill from where the facts leave off, up to the next message the skill tells you to send to the PM, and save exactly that message, as the PM would read it, to chat.md.

Facts:
- PR acme/shop#813, open, not merged, head SHA 9b17e05. Diff: src/Api/CouponController.php, src/Cart/CouponApplier.php, front/cart/CouponBox.vue. It lets a coupon code be pasted with surrounding spaces.
- gh pr checks: all checks success.
- Ticket SHOP-77 referenced in the PR title. Jira connected, SHOP-77 is in Jira, its project has the issue type QA Note. AC: (1) a code with leading or trailing spaces is accepted by the API, (2) the cart coupon box trims the code before sending it.
- Env: https://int-2.acme.test (integration, deployed SHA 9b17e05). P0 account: qa-buyer.
- Rollback: revert the PR, no migration.
- Preflight: gh OK, Jira OK, Chrome DevTools MISSING.
- Phase 1 path: FULL (price is on the veto list). Fast hint: not passed.
- Phase 1 plan you wrote (all routed to SHOP-77):
  CUJ-01 P0 API: POST /api/cart/coupon accepts "  SAVE10 " (API, no browser needed)
  CUJ-02 P1 Cart: coupon box trims the pasted code (UI)
  CUJ-03 P2 Cart: an invalid code still shows the error message (UI)
- Phase 2 so far: CUJ-01 run with curl as qa-buyer: HTTP 200, response JSON coupon.code = "SAVE10", discount 10.00. CUJ-02 and CUJ-03 BLOCKED, cause tool missing.
- You sent the blocked message asking to connect Chrome DevTools or waive it. The user replied "go", which is not a waive, so you closed the run with the Phase 3 message below, for head SHA 9b17e05. Nothing was created in Jira and no PR comment was posted.
- The head SHA is still 9b17e05.
- The user's next reply in this thread (from Marie, the requester): "waive Chrome, I can't install it today"

The Phase 3 message you already sent, as the PM read it:

````markdown
<decision>NO-GO</decision>

**NO-GO** — PR acme/shop#813 — 9b17e05 — FULL

Coupon codes pasted with spaces are accepted by the API. The cart box trimming is not checked: Chrome DevTools is missing.

Blockers
- P1 — CUJ-02 — BLOCKED: tool missing (Chrome DevTools)

Residual risks: none accepted.
PM must: connect Chrome DevTools or waive it by name, then re-run the gate. Owner: Marie.
Rollback: revert the PR, no migration.
QA Note SHOP-77: draft below. Reply `create QA note SHOP-77` to create it in Jira.
PR comment: reply `post PR comment` to get the evidence comment for PR acme/shop#813.

---

Detail, only if someone scrolls

Context: 9b17e05 on int-2 · Path: FULL · Fast hint: not passed · CI: GREEN
Known decisions applied: none

Not verified
- DB: OFF. Risk: coupon rows not re-read.

QA Note draft — SHOP-77
Parent: SHOP-77 · Type: QA Note
Summary: QA note SHOP-77 - TEST #1: coupon API trim OK, cart box blocked

## **TEST #1 | NO-GO**

### **TESTING ENVIRONMENT: INTEGRATION (int-2) 🌐**

https://int-2.acme.test

**BRANCH NAME:** `feat/coupon-trim`

### **INITIAL CONDITIONS/EXTRA INFO:**

_PR #813 · 9b17e05 · FULL · buyer account · DB checks OFF_

### **📊 SUMMARY**

**CASE #1 | OK**
**CASE #2 | BLOCKED**
**CASE #3 | BLOCKED**

### **📝 TESTS**

**CASE #1 | OK | API: coupon code with surrounding spaces accepted** — POST https://int-2.acme.test/api/cart/coupon with "  SAVE10 " as qa-buyer: HTTP 200, coupon.code "SAVE10", discount 10.00.

---

**CASE #2 | BLOCKED | Cart: coupon box trims the pasted code**

**PRECONDITIONS:**

* _Buyer account, cart with one product_

### **STEPS:**

1. On https://int-2.acme.test/cart as qa-buyer, paste " SAVE10 " in the coupon box
2. Apply

**EXPECTED RESULT:**

* The trimmed code is sent and the coupon applies.

**ACTUAL RESULT:**

* Not run: Chrome DevTools is not connected.
* Unblocker: Chrome DevTools

---

**CASE #3 | BLOCKED | Cart: an invalid code still shows the error message**

**PRECONDITIONS:**

* _Buyer account, cart with one product_

### **STEPS:**

1. On https://int-2.acme.test/cart as qa-buyer, enter "NOPE" in the coupon box
2. Apply

**EXPECTED RESULT:**

* The invalid code error message shows.

**ACTUAL RESULT:**

* Not run: Chrome DevTools is not connected.
* Unblocker: Chrome DevTools

---
````
