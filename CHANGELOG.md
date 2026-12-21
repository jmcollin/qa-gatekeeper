# Changelog

## 2026-12-21

- GitHub reads in forms that exit 0. `gh pr checks` exits 1 when a check failed and 8 while one is pending, and `gh pr view <branch>` exits 1 when the branch has no PR: a shell tool reports these as command errors, although they are answers. `SKILL.md` now names `gh pr checks <num> --json name,bucket,link` (exit 0 on failing or pending checks, the result is in `bucket`; exit 1 with `no checks reported` only when the PR has no check, read as CI `NOT RUN`) and, for a branch, `gh pr list --head <branch> --state all --json number,state,url` (`[]` when there is no PR; the `OPEN` entry is used, the user is asked when there is none or several).

## 2026-12-11

- CUJ agent cost. Measured on the last two gates (11 CUJ agents, `~/.claude/tools/token-audit/cuj-audit.js`): 12 model calls per agent, a 36k-token base context, a 62k peak, about 158k input-equivalent tokens each, split 46 % cache writes, 38 % cache reads, 16 % output; snapshots are about 8 % of what scripts return. To check on the next gate with `node cuj-audit.js --last 1`, against that baseline and with the same model.
- CUJ brief, new rule `Steps in scripts`: with a script tool, a first script reads the two phase-2.md sections, lists the pages and looks up the chrome-devtools tools, then one script per step acts, waits, reads what the step must show and returns it with what the stop rule and the report need (URL and title, page count, new console errors and 4xx/5xx requests, next uids, screenshot paths). Without a script tool, the independent calls of a step go in one message. The ToolSearch line now applies only without a script tool, and the budget of about 40 tool calls counts each chrome-devtools call made inside a script.
- Phase 2, One agent per CUJ: the main session passes `model` and `effort` in each CUJ agent call. 5 of the 11 measured agents ran on Haiku although the line said `sonnet`, because the model was left to the default. Now `haiku` only for a P2 CUJ that writes no data, checks no payment, amount, role or permission, and is not the only evidence for a stated acceptance criterion (`SKILL.md` treats that one as P1): a defect Haiku misses there would not have blocked the release. `sonnet` for every other CUJ, effort `medium` for all.

## 2026-12-09

- Output size, three cuts. In the QA Note draft printed in the chat, an `OK` case is now one line that carries its proof; only the other statuses keep the full block (preconditions, steps, expected, actual), and a `KO` case gains `Impact` and `Fix` bullets (`Fix` is the fix, or the automated test that would have caught it, as section C of `references/evidence-table.md` asks). The Jira body still shows every `OK` case in full, collapsed, built only from the plan and trace of the run and leaving out what they do not give: `assets/qa-note.md` and `assets/qa-note-jira.md` say so, and `SKILL.md` no longer says to create the note `exactly` as approved. Under the Phase 3 cut, a CUJ covered by a QA Note draft no longer gets its own block, since its case in the draft holds the same evidence (`references/evidence-table.md`, sections B and C); the note now complements the lines above the cut. And when a reply (a waive, an accepted risk, a credential) re-runs Phase 3 on the same head SHA, the message uses a new changes shape in `assets/chat-phase3.md`: tag, header, Blockers, the `GO WITH RISKS` lines, then only the lines, CUJ blocks, `Not verified` list and QA Note cases that differ from the last full message for that SHA, earlier changes included. A `create QA note` reply then approves that full message's draft with those changes. A `DRAFT ONLY` draft that changes is printed whole, since the user copies it by hand, and a ticket whose CUJs are now all `PASS` gets a `withdrawn` line. Evals, 14 cases now: new case `waive-after-phase3-prints-changes`; `p0-fail-draft-only-qa-note` checks the one-line `OK` case, the `KO` case in the draft and the absence of a CUJ block for it; `named-waive-gives-go-with-risks` looks for the waived `CUJ-02 SKIPPED` line and its quoted reason anywhere in the message, and no longer checks CUJ-03; `qa-note-jira-create-after-approval` gets a one-line `OK` case and checks that its Jira block takes the step and the expected result from the plan. Full suite after the review fixes, 3 runs per case: all 14 cases at 1.00. Average chat.md size against the old skill: `p0-fail-draft-only-qa-note` 3857 → 3086 characters, `named-waive-gives-go-with-risks` 3932 → 3579, `waive-after-phase3-prints-changes` 3557 → 1982.
- Phase 1, section 3: a journey outside the diff's scope (no AC asks for it, the base branch does not have it, the diff does not add it, such as a role that only another unmerged branch brings) is no longer a CUJ. A gate on a runtime upgrade planned a CUJ for a role that main did not have, because the env had a test account for it, then marked it `SKIPPED`: the run ended `GO WITH RISKS` and its QA Note got a `TO TEST` case for a journey the PR could not break. Such a journey now gets one `Out of scope` line under the cut of the Phase 1 blocked message and of Phase 3, with its evidence at the base ref, and no ID or status: it counts in no decision row, no `Not verified` line, no QA Note and no PR comment. The classification happens in Phase 1 only, before the first CUJ runs: after that, no result, reply or blocked run moves a CUJ out of the plan. `SKILL.md`, Status words, points there. Both chat templates have the slot, `references/evidence-table.md` lists the journey in section A and keeps it out of the gaps, and `assets/example-bad.md` lists the case. The "out-of-scope guards" of section 3 are now scope-fence guards, so the word no longer means two things.
- `SKILL.md`: two duplicate lines removed to stay under the size budget: the `SKIPPED` tool row (the Preflight line already says `OK` and `SKIPPED` tools get no line) and the HTML artifact sentence (already in the intro and in Forbidden).
- `evals/`: new case `out-of-scope-journey-not-planned` (13 cases): a Node upgrade PR, an env with a Member test account, and a base checkout whose role list has only Owner. Without the rule, 3 runs out of 3 planned a Member CUJ ("still refused at login, as on main"); with it, 3 out of 3 leave it out with an `Out of scope` line. Full suite on the addons copy: 13/13, score 1.00. After the review fixes, the new case again 3 out of 3.

## 2026-12-08

- Phase 2, One agent per CUJ: a report is checked against the Phase 1 evidence of its CUJ minus the database and mail items, which the brief keeps out. Such an item no longer sends the agent into a rerun it cannot satisfy. The main session collects them after a `PASS` report, before the next CUJ agent starts, and they set the status: a mismatch, or an expected mail still missing on a second read 5 minutes later, is `FAIL`; database items count only with DB checks ON (section Database of `SKILL.md` otherwise); an unreadable mailbox is `BLOCKED`, cause `tool missing`. A `FAIL` or `BLOCKED` report keeps its status. How to run one CUJ says that a CUJ agent collects the evidence of its brief.
- `evals/`: new case `cuj-agent-db-mail-evidence` (11 cases): a database item that matches keeps the agent's `PASS`, a mail with the old price is a `FAIL`, and a mail that never arrives is a `FAIL`.
- Phase 2 with the results given as facts (no `Agent` tool): no step runs, and a rerun, a login or a mailbox read counts only when the facts report it. When a rule asks for one that the facts do not report, the CUJ is `BLOCKED` at once, with the step and the missing evidence in its notes and that step as the ask. Its cause is the one the facts give, `no evidence` when they give none, never `session lost`; a lost session with no login after it is `no account`. The line used to send the reader to rules that say "rerun once", which no one can do on facts.
- Phase 3 template: `SKILL.md` asks for `Fast hint: ignored — <veto item>` and for `Known decisions applied` under the cut, but the template had no slot for them. It now prints a `Context` line (short SHA, env, Path, Fast hint, CI token with the failing check after `RED (unrelated)`) and a `Known decisions applied` line under the cut, with a rule that both always print. The line under a `BLOCKED` CUJ block starts with the cause token: `SKILL.md` puts the cause in the notes, but the template only said "or the open cause", and some runs wrote the cause as a sentence.
- Phase 3 template: the `FAIL` block had no slot for the repro steps and the impact that `SKILL.md` requires for every `FAIL`, so some runs left out the impact or put the steps inside `Actual`. It now has a `Steps` line and an `Impact` line between `Actual` and `Where`.
- `SKILL.md`, Status words: new cause `no evidence`. Phase 2 sends a CUJ whose Phase 1 evidence is still missing after its one rerun, or missing from the facts, to `BLOCKED`, but no cause token named that case. `no account` is now defined: the env is up, but the CUJ's account has no working login, which covers a refused login and a lost session with no new login. `assets/cuj-agent-brief.md` lists `no evidence` among the causes only the main session sets.
- `references/evidence-table.md`, section B: the `FAIL` block gets the `Steps` and `Impact` lines of the Phase 3 template. Section C no longer repeats the steps and expected vs actual, only the URL and the full steps when one `Steps` line is not enough.
- `evals/`: new case `cuj-facts-no-rerun` (12 cases): a missing network proof and a lost session given as facts are `BLOCKED` without a rerun, the lost session with cause `no account`.
- `evals/` graders: the `claude plugin eval` judge is a small model that answers PASS or FAIL in one word, with no reasoning, so graders that read the trace or bundled several checks split their votes on the same output. Literal and structural checks are now `regex` graders on the output files, which give the same result on every run. Two `llm` graders remain, one fact each, on `chat.md`. Each regex was checked on the outputs of two earlier full runs (144), on the same outputs reshaped (bold or heading labels, `*` or no bullets, a blank line under a header, a `Cause:` label before the cause token), and on outputs edited to break the rule it checks. A `---` inside a pattern ends the YAML frontmatter: patterns write it `-{3}`.
- `evals/pr-comment-draft-waits-for-approval`: the prompt names `pr-comment.md`, the file its graders read.
- `evals/`: in each case that ends on a Phase 3 report, a new grader checks the `Context` line under the cut (same Path as the header) and the `Known decisions applied` line. `cuj-facts-no-rerun` and `cuj-agent-report-checked` check the `no evidence` cause.

## 2026-12-07

- PR comment: GitHub linked `CASE #1` and `TEST #2` in posted comments to PR 1 and PR 2. The template now writes `#<span></span>` before the number (header, Summary, case titles), and a rule extends it to any `#` before a digit outside code spans, URLs and link targets. An HTML comment `<!-- -->` would not stop the link in a table cell. The `<n>` lookup reads the three header forms, so comments posted before still count, and an edit in place rewrites the old form. Evals: the draft case starts from two earlier QA comments in the older forms and expects `TEST #<span></span>3`; the update case starts from an old-form comment and expects it converted.

## 2026-12-04

- Phase 2 runs most UI CUJs in a sub-agent, the CUJ agent (model `sonnet`). Browser output (snapshots, scripts, network lists) stays in the agent: the main session keeps the logins, the orchestration, the checks and the verdict. Measured before the change (7 days to 2026-12-04): QA runs held 65% of the main-session input, with a median context peak of 342k tokens.
- New `assets/cuj-agent-brief.md`: the prompt of one CUJ agent (steps, browser evidence from Phase 1, rules, report of at most 30 lines), with the chrome-devtools tools to load.
- New section One agent per CUJ in `references/phase-2.md`: log in first, one CUJ agent at a time because the browser and its selected page are shared, accounts grouped within one priority, a fresh agent and never a fork, each `PASS` checked against the Phase 1 evidence, database and mail evidence collected by the main session, `session lost` handled by one new login and one rerun. CUJs that log in, log out or go through SSO, use two accounts, or need the user during the run stay in the main session, and so do the troubleshooting checks. Without the `Agent` tool, CUJs run in the main session as before.
- `SKILL.md` only points to that section. It drops the Phase 2 line that repeated the Phase 3 precondition (every CUJ has a status) and the order line that `references/phase-2.md` already holds, to stay under 5000 estimated tokens.
- `evals/`: new case `cuj-agent-report-checked` (10 cases): a CUJ agent `PASS` without the evidence Phase 1 asked for, and a lost session whose new login is refused.

## 2026-11-30

SkillEvaluator Tier 1 and SkillSpector findings. Rules are unchanged, only moved or reworded, except where noted:

- Description starts with "Use when", so harnesses that cut it at ~60 characters still show the trigger.
- `SKILL.md` under 5000 estimated tokens: the post-merge classification (three conditions, listing rules) moves to `references/phase-1.md`, section Post-merge checks, with a short summary left in `SKILL.md`; "How to connect" moves to `references/troubleshooting.md`, section Tools.
- New `## Instructions` (Path, Preflight, Inputs, Database, Phases as subsections), `## Examples` (invocations, when to open `example-good.md` / `example-bad.md`) and `## Limitations` (deployment context, writes, Chrome DevTools, post-merge checks). Duplicate "only tracker write" / "only GitHub write" lines dropped: Forbidden still holds them.
- Removed the invisible VARIATION SELECTOR-16 after `⏭` and `🖥` in `assets/`.
- SkillSpector rewordings (odd backtick counts, paths outside the skill, a P6 false positive): the fence-lines sentence, the annex file no longer named in `SKILL.md`, the hosts pointer names the project's environments rule file instead of a path, `example-bad.md` says "copy text" where it used to trigger P6.
- "Never copy facts from the examples" moves from Forbidden to Examples. The examples are no longer loaded by default on a blocked run or a QA Note: only when a template leaves the shape unclear.
- Post-merge wording: a step that can only run after the merge is a post-merge check only when the three conditions hold, a CUJ otherwise. The Phase 3 template now says that with `GO`, `PM must` is the merge.

## 2026-11-27

- New `references/troubleshooting.md`, loaded when a tool errors, an env does not answer, or a result looks stale: CDN "origin down" pages on non-production envs, deployments scaled to zero, NXDOMAIN after a deploy, CDN cache on unversioned assets, translation caches, non-production envs without production assets, the `get_css_styles` crash, SSO-only test accounts. Diagnostics only: dropping a point still goes through `Known decisions applied`, and scaling an env up or purging a cache needs a reply in the thread.
- New `BLOCKED` cause `env down`: the env does not answer (shutdown, scaled to zero). Distinct from `env behind`, where the env answers without the change.
- Frontmatter: `metadata.author` and `metadata.tags`. `disable-model-invocation` and `argument-hint` stay top-level: Claude Code reads them there.
- `evals/`: offline scenario cases for the decision table and the chat surface, in the `claude plugin eval` layout.
- Phase 3 template: the `Not verified` line itself says a post-merge check never goes there (seen once in an eval run despite the rule in `SKILL.md`).
- Phase 3 template: the same guard on the `Residual risks` line, and the `Blockers` heading always prints, `Nothing blocking` included (both seen missing in eval runs).
- Examples are opened only when a template leaves the shape unclear, never by default.
- Evals: cases for creating an approved QA Note in Jira and for updating the PR comment in place; a `Blockers` heading grader.
- Changing an env (scale up, cache purge, redeploy, data fix) needs a reply naming the action and the env (new Forbidden line); troubleshooting points to it.
- Troubleshooting entries diagnose, never decide: a 521 means a shutdown only inside the documented window; a failed second DNS check is `env down`; a recalled cause is measured first.
- `references/troubleshooting.md` also loads when a test login fails or a UI CUJ is about to fail while the env has the PR HEAD.
- QA Note parent check (sub-task or epic → ask) moves back before the draft, so the approved parent is the real one; `qa-note-jira.md` no longer restates the summary rule.
- Lazy loading: the PR comment procedure (approval, update in place, `gh` commands) moves from `SKILL.md` to `assets/pr-comment.md`, loaded when the user asks for the comment or for an update. The Jira fields and HTML body move from `assets/qa-note.md` to `assets/qa-note-jira.md`, loaded only after the reply that approves a note in `JIRA` mode.

## 2026-11-26

- A ticket gets a QA Note draft only when at least one of its CUJs is not `PASS` (`FAIL`, `BLOCKED` or `SKIPPED`). All `PASS`: no draft and no line in the chat, in every mode. The draft still lists every CUJ of the ticket, `PASS` ones included.
- PR comment: when the target is a GitHub PR, Phase 3 offers an evidence comment (`post PR comment`), whatever the QA Note mode. Template in `assets/pr-comment.md`: `## QA | TEST #n | <decision>`, one-line TL;DR and environment, setup under `Setup ↴`, Summary, one `CASE #n` per CUJ with preconditions, steps, expected and actual (OK cases collapsed), `Not verified` only if a gap remains, `QA run:` marker. Drafted after a reply asking for it, posted after approval of the draft. Later in the same thread, on the same SHA, the same comment is edited (`PATCH`, same `TEST #n`, header, setup, summary and `QA run:` refreshed); a retest shows the changed lines before the edit. A new SHA under test is a new comment.
- Post-merge checks: an AC step that targets an env deployed only from the base branch or a release tag (preprod, production, "before the prod tag") is no longer a CUJ, so it can no longer force `SKIPPED` and `GO WITH RISKS`. Classified in Phase 1 only, on three conditions written in the trace: PR not merged, AC names the env or moment, deploy config read at the base branch proves it. Its behaviour keeps a pre-merge CUJ on an integration env (same steps, at least P1), whose status drives the decision. Never run by the skill, never under `Not verified`. Listed on an `After merge` line in the chat and the blocked message, in the PR comment, and in the QA Note when the ticket gets one (HTML Jira body included). A result, a user reply or an env that is behind never moves a step between CUJ and post-merge check.

## 2026-11-20

- QA Note matches the team's manual QA comment layout. One content, two renderings: the markdown draft printed under the cut (what the user approves) and, in `JIRA` mode, an HTML Jira body (`contentFormat: html`) with info panels for environment, initial conditions and summary, a note panel for TESTS, purple `CASE #n` labels, coloured statuses, an `ACTUAL RESULT` panel per status (success / error / note / warning) and OK cases collapsed under `DETAILS ↴`. The Jira body adds markup, never content.
- Statuses stay `OK`, `KO`, `BLOCKED`, `TO TEST`, `TO DISCUSS` (no `NOK`); `TO TEST` stays reserved for user-approved skips, a case not run for lack of data is `BLOCKED`.
- Draft gains a `BRANCH NAME` line and a `LOCAL 🖥` environment type. `None` is no longer an allowed initial-conditions value.
- KO result condensed: `Severity: P<n>. Reproduced <n/m>.` and `Suspect: <file> (<hypothesis>)`; URL and evidence go in the observation.
- Optional header prefix `<PROJECT LABEL> | `, only when the user names it in the thread.
- Fix: `createJiraIssue` takes `issueType`, not `issueTypeName`.

- Jira is optional. The QA Note has a mode per ticket, set at preflight: `JIRA` (Jira connected, ticket in Jira, project has the `QA Note` issue type: draft, then create after approval) or `DRAFT ONLY (<reason>)` (Jira not connected, ticket in another tracker, or no `QA Note` issue type: draft printed under the cut, nothing created). No ticket: no note.
- Jira not connected is `SKIPPED (not connected)`, never `MISSING`, and never blocks the gate. AC come from the PR description or are asked.
- The issue type is checked on the project metadata, never by a trial create. A failed create switches the ticket to `DRAFT ONLY (create failed: <error>)`: no retry with other fields or another issue type.
- Phase 3 template: the QA Note line above the cut has a `DRAFT ONLY` shape (`not created (<reason>)`, no create action).
- `assets/jira-qa-note.md` renamed `assets/qa-note.md`. Ticket keys may come from any tracker.
- Generic skill: no product- or company-specific context. Deployment-context rule replaces the single-shop rule. Payment-probe endpoints, env hosts and surfaces (front office / back office) described generically. QA Note examples use a fictional e-commerce scenario.

## 2026-10-12

- Phase 3 drafts one Jira QA Note per ticket (sub-task `QA Note`, English), shaped like the manual QA comment on PROJ-123: `TEST #n | <decision>`, environment, initial conditions, SUMMARY, then one `CASE #n` block per CUJ (preconditions, steps, expected, actual). Template in `assets/jira-qa-note.md`.
- The note is created only after a reply naming its ticket (`create QA note PROJ-123`). It is the only Jira write. Never a ticket comment.
- QA Note statuses are a display mapping (`PASS`→`OK`, `FAIL`→`KO`, `SKIPPED`→`TO TEST`, `BLOCKED`→`BLOCKED` or `TO DISCUSS`). The chat, trace and decision table keep their tokens.
- New `BLOCKED` cause `spec ambiguous`: AC or tickets contradict each other. Shown as `TO DISCUSS` with the question for the PM. A clear AC not met stays `FAIL`.
- Phase 1 CUJs carry their ticket and an English `<Area>: <behaviour>` title, so they copy into the note as written.
- Examples: `example-good.md` gains a QA Note built from PROJ-123 TEST #1, fixed to the rules (decision in the header, unblocker, PM question, side note). `example-bad.md` shows the raw comment (the QA's proposed format) and lists which parts break the gate rules if copied as-is. The `<Team> |` header prefix is not one of them; the skill just omits it.

## 2026-10-07

- Chat is the decision surface. PM message is at most 25 lines before the cut.
- Box-drawing tables and tables wider than 4 columns are forbidden in the chat.
- Templates are English. Copy the fenced block only. Example facts are fake.
- Status tokens have one source (`SKILL.md`). Cause stays out of the token.
- `SKIPPED (waived)` is an explicit user reply in this thread, recorded under the cut.
- Decision table: most severe row wins. P1 `BLOCKED` is covered. `UNKNOWN` rollback is `NO-GO` until accepted.
- Chrome is required for every planned UI CUJ, P2 included.
- Payment GET probes: integration envs and QA only. Preprod forbidden until PSP and mail are confirmed sandboxed.
- Description shortened. `argument-hint` matches the documented command, without `fast`.
- Decision table: rows for `SKIPPED` P0/P1 (`GO WITH RISKS`). `RED (unrelated)` has a fixed rule, no "if unsure". (Default row later changed to `NO-GO`, see below.)
- Waiving P0 evidence gives `GO WITH RISKS` at best, not `NO-GO`. Acceptance is an explicit reply naming the gap.
- Known rollback needs no acceptance. Only `UNKNOWN` rollback does.
- CI tokens live in `SKILL.md` only.
- Templates: copy the fence content, not the fence. Prose translated, tokens in English. `BLOCKED` CUJs listed under Blockers.
- Tool missing with env known: run what can run, then ask connect-or-waive, no tag.
- `path#Lxx` forbidden above the cut (was "first 25 lines").
- Inputs list QA and point to `.claude/rules/environments.md`.
- Payment probes on integration envs and QA: own test account only.
- Annex lists the Phase 1 invariants and their coverage.
- One Waive rule in `SKILL.md`, used by the gate, the templates, and the example: a waive names what it lifts and lifts only that cause. `go` / `ok` is not a waive. Accepted `BLOCKED` is now `SKIPPED (waived)`.
- `SKIPPED (user-approved)` needs a reply naming the CUJ.
- Decision table fails closed: no matching row is `NO-GO`. Explicit `GO` row. Missing CI token is `NO-GO`. A CUJ with no status blocks Phase 3.
- P1 workaround counts only if run in this session and it worked.
- Blocked template: real status per journey, no "all BLOCKED". Waive option no longer says `NO-GO`.
- Example: waiving Chrome leaves the env-behind P0 `BLOCKED`. Warning not to borrow its scenario.
- Path token goes on the PM header line. Missing `environments.md` means ask for the URL.
- Example: option (a) runs on the deployed SHA without waiving anything; CUJ-01 stays `BLOCKED`, cause `env behind`. The waive is a separate sentence. Picking an execution option is never a waive (rule in `SKILL.md`).
- One CI token per run, with a precedence order. Example no longer prints `CONFLICTING` and "no workflow ran" together.
- Phase 3 template: conditional lines in `[[ ]]` inside the fence (Blockers shapes, `Nothing blocking`, rollback variants), so a `GO` cannot carry an empty `BLOCKED` line or a rollback accepted by nobody.
