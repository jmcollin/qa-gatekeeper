# QA Note — one per ticket with a CUJ not PASS, always in English

Everything outside the fences is an instruction. The QA Note is the QA report attached to one ticket. In `JIRA` mode it is created as a Jira sub-task of type `QA Note` under the ticket; in `DRAFT ONLY` mode it is only printed, for the user to copy into their tracker. It complements the Phase 3 chat; it never replaces the lines above the cut. The modes, the approval rule and the status mapping are in `SKILL.md` (section QA Note). Do not restate them. A filled draft (PROJ-123) is in `assets/example-good.md`, section QA Note; the shape to avoid is in `assets/example-bad.md`, section QA Note.

The note has one content and two renderings:

- **Draft** (this file, markdown): what is printed under the chat cut, in every mode. This is what the user approves.
- **Jira body** (`assets/qa-note-jira.md`, HTML): `JIRA` mode only, loaded after the reply that approves the note. The approved draft, rendered with Jira panels and colours. Same words, same order, same cases: rendering adds markup, never content. One exception: each OK case, one line in the draft, gets its full block in Jira, collapsed, built from this run's facts.

Summary line, every mode: `QA note <KEY> - TEST #<n>: <one-line outcome>`, e.g. `QA note PROJ-123 - TEST #1: Free returns badge OK, badge ordering blocked, bundle scope to discuss`. Print the parent, that summary, and the draft.

## Before drafting

- Parent: the ticket key. If the ticket is itself a sub-task or an epic, ask which issue to attach the note to before printing the draft, so the parent the user approves is the real one.
- `<n>`: in `JIRA` mode, read the ticket's existing QA Notes (JQL `parent = <KEY> AND issuetype = "QA Note"`); `<n>` = highest `TEST #k` found in their summaries + 1, or 1 if none carries one. In `DRAFT ONLY` mode, use 1 unless the user gave a number, and say so in the line above the cut.
- Cases: the CUJs that cover this ticket, in plan order, renumbered `CASE #1`, `CASE #2`, … for this note. A CUJ covering two tickets appears in both notes.
- Header prefix: `<PROJECT LABEL> | ` before `TEST #<n>` only when the user named a project label for the note in this thread (e.g. `SCV PROJECT`). Otherwise no prefix. Never invent one from the epic or the repo name.

## Draft

Copy the content of the fence, without the fence lines. `[[ … ]]` is a choice: keep what applies, drop the brackets. Replace every `< >`.

```markdown
## **[[ <PROJECT LABEL> | ]]TEST #<n> | <GO|NO-GO|GO WITH RISKS>**

### **TESTING ENVIRONMENT: <INTEGRATION (<env name>) 🌐|QA 🌐|PREPROD 🌐|LOCAL 🖥>**

<environment URL>

**BRANCH NAME:** `<branch>`

### **INITIAL CONDITIONS/EXTRA INFO:**

_<PR <id> · <short sha> · FAST|FULL · accounts by role label (never credentials) · flags · DB checks ON|OFF>_

### **📊 SUMMARY**

**CASE #1 | <OK|KO|BLOCKED|TO TEST|TO DISCUSS>**
**CASE #2 | <…>**

### **📝 TESTS**

[[ one entry per case, in order. An OK case is one line:
**CASE #<n> | OK | <Area>: <behaviour checked>** — <observation that proves it, with business IDs (product, order, customer), measured values, languages or breakpoints checked>[[ (Note: <only if checked against a proxy, e.g. no data for the exact precondition>) ]]
[[ only if a defect outside the scope was seen during this case:
* Side note (pre-existing, out of scope): <one sentence> ]]
  — any other status, the full block: ]]

**CASE #<n> | <KO|BLOCKED|TO TEST|TO DISCUSS> | <Area>: <behaviour checked>**

**PRECONDITIONS:**

* _<data / account role required>_

### **STEPS:**

1. <step; step 1 carries the environment URL>
2. <step>

**EXPECTED RESULT:**

* <expected>

**ACTUAL RESULT:**

[[ KO:
* <observation, with URL and evidence: HTTP status / payload / console / SQL if DB ON>
* Impact: <who is hit and how, one sentence>
* Severity: P<0-3>. Reproduced <n/m | once>.
* Suspect: <path#Lxx | path (UNKNOWN line — reason)> (<root-cause hypothesis tied to a diff hunk, or UNKNOWN>)
* Fix: <the fix, or the automated test that would have caught it>
  — BLOCKED:
* <what was tried, with IDs/URLs, and why it cannot be verified here>
* Unblocker: <data, access, deploy>
  — TO TEST:
*
  — TO DISCUSS:
* <what was observed>
* <conflicting tickets / AC, e.g. "PROJ-122 stores the flag per product, PROJ-123 AC refers to the selected variant">
* Question: <the decision the PM must take> ]]
[[ only if a defect outside the scope was seen during this case:
* Side note (pre-existing, out of scope): <one sentence> ]]

---

[[ only when this ticket has post-merge checks:
### **⏭ AFTER MERGE**

**<Area>: <behaviour checked>**

1. <step; step 1 carries the environment URL>
2. <step>

**EXPECTED RESULT:**

* <expected>

**OWNER:** <name, or the requester> ]]
```

## Rules

- English only, whatever the chat language.
- Header token = the `<decision>` token of the Phase 3 chat. Same token, never another.
- One entry per case, `---` (draft) or `<hr>` (Jira body) after each: one line for an OK case, the full block for any other status. SUMMARY lists every case, in order.
- The PM-facing chat stays the decision surface. Do not copy the note above the chat cut. Never print the HTML in the chat.
- Facts only from this run. Never copy facts from an example.
- Do not print this Rules section.
