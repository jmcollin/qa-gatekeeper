# Phase 3 — copy the content of the fenced block only

Everything outside the fence is an instruction. Do not print it. Do not print the fence lines either: line 1 of the chat is the `<decision>` tag.

Inside the fence, `[[ … ]]` is a choice: keep only the line or lines that apply, drop the brackets and the instruction. Nothing in `[[ ]]` or `< >` reaches the chat as written.

```text
<decision>{GO|NO-GO|GO WITH RISKS}</decision>

**{GO|NO-GO|GO WITH RISKS}** — PR <id> — <short sha> — FAST|FULL

<one or two sentences: business impact. No file path here.>

Blockers
[[ one line per P0/P1 CUJ whose status is FAIL, BLOCKED or SKIPPED, in plan order, each in one of these shapes:
- P0 — CUJ-<n> — FAIL: <finding, one sentence>
- P0 — CUJ-<n> — BLOCKED: <every cause still open>
- P1 — CUJ-<n> — SKIPPED (waived): <gap>. Waived by <who>: "<their reply>"
- P1 — CUJ-<n> — SKIPPED (user-approved — <reason>). Approved by <who>: "<their reply>"
  — or, if there is none —
Nothing blocking. <remaining P2s in one line, or: no P2> ]]

Residual risks: <none, or the accepted gaps> [[ never a post-merge check: it lives only on the After merge line ]]
PM must: <action>. Owner: <name, or the requester>.
Rollback: [[ <revert / flag / cache clear> | UNKNOWN, accepted by <who>: "<their reply>" | UNKNOWN, not accepted ]]
[[ only when the run has post-merge checks:
After merge: <check> on <env>[[, <next check> on <env>]]. Owner: <name, or the requester>. ]]
[[ one line per ticket with at least one CUJ not PASS, or nothing if there is none, in the shape of its QA Note mode:
QA Note <KEY>: draft below. Reply `create QA note <KEY>` to create it in Jira.
  — or, mode DRAFT ONLY —
QA Note <KEY>: draft below, not created (<reason>). Copy it into the ticket. ]]
[[ only when the target is a GitHub PR:
PR comment: reply `post PR comment` to get the evidence comment for PR <id>.
  — or, when this thread already posted it for this SHA —
PR comment: <comment URL>. Reply `update the PR comment` to put this run in it. ]]

---

Detail, only if someone scrolls

Context: <short sha> on <env> · Path: FAST|FULL · Fast hint: [[ honored | not passed | ignored — <veto item> ]] · CI: <token>[[ — for RED (unrelated): <failing check> ]]
Known decisions applied: <none, or each dropped or downgraded point, with its source and the SHA it was re-checked on>
[[ only when Phase 1 left journeys out of scope (`references/phase-1.md`, section 3), a blank line, then one line each:
- Out of scope · <journey> · <where it is missing at the base ref>. ]]

[[ one block per CUJ that no QA Note draft below covers, in plan order. A FAIL block:
CUJ-<n> · P<0-2> · FAIL
Expected: <…>
Actual: <…>
Steps: <repro steps, one line>
Impact: <who is hit and how, one sentence>
Where: <file#Lxx or file (UNKNOWN line — reason)>
  — any other status:
CUJ-<n> · P<0-2> · <STATUS>
<the evidence Phase 1 asked for; for BLOCKED, the cause token from `SKILL.md` first, then what is missing, one line> ]]

Not verified
- DB: [[ OFF. Risk: <state not re-read>. | ON, SQL in the evidence above or in the QA Note cases below. ]]
- <other gap>: <risk> [[ never a post-merge check: it lives only on the After merge line above the cut. Never an out-of-scope journey either ]]

[[ one block per ticket with at least one CUJ not PASS, or nothing if there is none:
QA Note draft — <KEY>
Parent: <KEY> · Type: QA Note
Summary: <summary per assets/qa-note.md>
<draft per assets/qa-note.md (markdown draft, never the HTML Jira body), in English> ]]
```

## Same head SHA, after a reply

When this thread already has a full-shape Phase 3 message for the same head SHA (a waive, an accepted risk, a credential that unblocked a CUJ), copy this fence instead of the one above. The reference is the last full-shape message for that SHA, never an earlier changes message: print everything that differs from it, earlier changes included. A new head SHA gets the full shape above.

```text
<decision>{GO|NO-GO|GO WITH RISKS}</decision>

**{GO|NO-GO|GO WITH RISKS}** — PR <id> — <short sha> — FAST|FULL — changes since the last full message

Blockers
[[ the Blockers lines, in the shapes of the full template ]]

[[ only with GO WITH RISKS: the Residual risks, PM must and Rollback lines, in the shapes of the full template ]]
[[ each other line above the cut of the reference message whose text changes, in its new text, in the same order ]]
Other lines: unchanged.

---

[[ each CUJ block that no QA Note draft covers and whose text changes, in the shapes of the full template ]]
[[ only if it changes: the whole Not verified list, in the shape of the full template ]]
[[ one line per ticket whose CUJs are now all PASS:
QA Note draft — <KEY> — withdrawn, every CUJ PASS ]]
[[ one block per DRAFT ONLY draft that changes: the whole updated draft, in the shape of the full template ]]
[[ one block per JIRA draft that changes:
QA Note draft — <KEY> — changes
Summary: <new summary>
<the draft header line, only if the decision token changed>
<each changed case: its SUMMARY entry, then its TESTS entry> ]]
```

## Rules

- Pick one token. The tag and the bold line use that same token. Do not print the braces.
- Nothing above the tag. No tag in Phase 1.
- `GO WITH RISKS` keeps Residual risks, Owner, and Rollback above the cut.
- `UNKNOWN, not accepted` only appears with `NO-GO` (decision table in `SKILL.md`). A known rollback needs no acceptance.
- The `Blockers` heading always prints, `Nothing blocking` included: the PM scans for it.
- The `Context` and `Known decisions applied` lines always print under the cut of the full shape. The Path token is the one in the header.
- `GO` always has `Nothing blocking`. A `GO` with a Blockers line is a contradiction: re-read the decision table.
- The `After merge` line is not a blocker, not a residual risk, and not a `Not verified` item. It fits with any decision, `GO` included (`references/phase-1.md`, section Post-merge checks). With `GO`, `PM must` is the merge and does not repeat it.
- Translate the prose to the user's language. Tokens stay in English. The QA Note drafts stay in English entirely.
- The `create QA note <KEY>` line is the action, not a question after evidence. Nothing is written to Jira until that reply arrives (section QA Note in `SKILL.md`). In `DRAFT ONLY` mode there is no action: nothing is ever written.
- In the changes shape, a `create QA note <KEY>` reply approves the draft of the reference message with the changes of the last changes message applied. A withdrawn draft has no action.
- Do not print this Rules section.
