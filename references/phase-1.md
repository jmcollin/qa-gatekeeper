# Phase 1 — scoping

Read this when starting the static review. Status words, skip rules, and the Phase 2 gate are in `SKILL.md`. Do not restate them.

Working notes go under the chat cut, or in the trace. The PM message is the fenced block in `assets/chat-phase1-blocked.md` when blocked, otherwise a one-line progress note, then Phase 2.

## 1. Changeset

- Files by surface: front office, back office / admin, API, SQL, config, emails, cron, permissions
- Migrations: purpose, tables, idempotency, existing-data risk, rollback
- Side effects: cache, indexes, framework hooks / events, SSO, CDN, flags, emails
- CI: one CI token from `SKILL.md`. For `RED (unrelated)`, check the failing check on the base branch too
- SHA check: verify if the env SHA contains the PR HEAD. Touched files not deployed → those CUJs are `BLOCKED`, cause `env behind`. Do not put the cause inside the status token.

In the PM message, CI and the SHA gap are one or two sentences. The file list stays under the cut.

## 2. Invariants and risks

Fast: 3–5 rows. Full: 5–12 rows.

Working-trace columns only. Do not render this grid in the chat:

`Surface | Invariant / risk | P0–P2 | Required evidence | Blast radius`

Blast radius examples: one language vs all, customer group, flag off by default, front office vs back office.

Under the cut, one bullet, not a 5-column table:

`- P0 · SSO login · Owner, Member, and orphan land on my-account with no loop. Evidence: redirect chain, 0 console errors. Blast: all customers.`

## 3. CUJs

Only journeys the diff can break or the ticket claims.

A journey is out of the diff's scope when no AC names it, the base branch does not have it, and the diff does not add it: a role, page, flag or feature that only another unmerged branch brings. An env or a test account that has it proves nothing: envs often carry other branches. Before planning a journey for a role or feature no AC names, read where it is defined at the base ref. Base ref unreadable, or the role or feature found there → it stays a CUJ.

Classify in Phase 1 only, before the first CUJ runs, with the evidence in the working trace. Once Phase 1 is written, a planned CUJ follows the status rules of `SKILL.md`: no result, user reply or blocked run makes it out of scope.

An out-of-scope journey gets no CUJ, not even a "still refused" or "still hidden" check: nothing at the base ref or in the diff defines it. It has no ID and no status, so it never reaches the decision table, `Not verified`, a QA Note or the PR comment. It is one line under the cut of the Phase 1 blocked message and of Phase 3, with its evidence:

`- Out of scope · Partner dashboard · route /partner absent from routes/web.php at main, not added by the diff.`

Working trace, not the chat grid:

`ID | ticket | title | actor+role | preconditions | steps | expected | P0–P2 + why (file, + #Lxx if known) | evidence to collect`

- `ticket`: the ticket key the CUJ covers (Jira or any tracker), or `none`. It routes the CUJ to that ticket's QA Note (`assets/qa-note.md`).
- `title`: `<Area>: <behaviour checked>`, in English, e.g. `PDP Delivery & returns: Product with Free returns = NO shows no returns badge`.
- Preconditions, steps and expected: in English too, numbered steps, env URL in step 1. They are copied into the QA Note as written.
- Cover the AC first, then regressions, then scope-fence guards (`the X is not displayed elsewhere`) when the AC fences the scope.
- An AC step that can only run after the merge is a post-merge check when it meets the three conditions of section Post-merge checks below, a CUJ otherwise. Its behaviour still gets a pre-merge CUJ.

Evidence is specific: `HTTP 200 + cart JSON has X`, `no console error on checkout`, `mail subject/body/link`, `SELECT order state`. Do not demand console+network+UI on a non-UI CUJ.

Under the cut, one line:

`- CUJ-01 · P0 · owner account · SSO login, no loop, external return_to neutralized. Evidence: network chain, console.`

### Post-merge checks

Some AC steps can only run once the PR is merged: they target an env that gets the change only from the base branch or a release. Classify them here, before the first CUJ runs. A step is a post-merge check only when all three hold. Write the evidence of each in the working trace:

1. The PR is not merged yet.
2. The AC names that env (preprod, production) or that moment (`after merge`, `before the prod tag`). A step that also names a pre-merge env is split: that part is a CUJ.
3. The deploy config (CD workflow, helm values, environments file), read at the base branch, shows that env is deployed from the base branch or a release tag, never from a PR. The PR changes that config, or it cannot be read → the step stays a CUJ, at its Phase 1 priority, under the normal status rules.

Then:

- Its behaviour gets a pre-merge CUJ on an env that has the change (integration, QA): same steps and expected, same priority as the AC step and at least P1. That CUJ's status drives the decision through the table, like any CUJ.
- The post-merge check has no status token and never changes the decision. This skill never runs it. It is never listed under `Not verified`.
- It is listed on the `After merge` line of the chat (check, env, owner), and with steps, expected, env URL and owner in the PR comment and, when the ticket gets a QA Note, in the note. With `GO`, `PM must` is the merge and does not repeat it.
- Once Phase 1 is written, nothing moves a step between CUJ and post-merge check: not a result, not a user reply, not an env that is behind. A CUJ `BLOCKED` by `env behind` on an integration env stays a CUJ.
- A post-merge check that fails after the merge is a new defect on the merged SHA, outside this run.

Working trace:

`ticket | title | env URL | steps | expected | owner | AC wording | deploy evidence (file at base ref) | covering CUJ`

Under the cut, one line:

`- After merge · preprod · file upload and processing, same file as CUJ-01. AC: "before the prod tag". Deploy: preprod built from tags only (CD workflow at main).`

## 4. Access

Minimum roles for P0/P1 only. What each account must and must not do.
Name the single account that unblocks P0s if one is enough.
Do not print credentials. Account labels are enough.

## 5. SQL plan

Only if DB checks ON: objective, tables, assertion, proposed `SELECT`.
OFF: one line under the cut, `DB: not verified`.

## 6. Rollback

Full path: how this reverts — flag, revert PR, cache clear, migration down or not. If unknown, say `UNKNOWN`.
Fast path: one line.
This feeds the decision table in `SKILL.md`. If Phase 1 is blocked, rollback is one line under the cut.
