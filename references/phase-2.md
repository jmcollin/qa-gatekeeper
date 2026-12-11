# Phase 2 — execution

Read this before the first CUJ. Status words and skip rules are in `SKILL.md`. Do not restate them.

## Order

P0 → P1 → P2. Never by page order.

Run every CUJ of the Phase 1 plan. A UI CUJ of any priority needs Chrome DevTools. If it is missing, that CUJ is `BLOCKED`, cause `tool missing`, including P2.

A CUJ that cannot be simulated from the browser: say why, propose another source (unit tests, a code path you can read), and ask before settling on it.

Before the Phase 3 chat, every Phase 1 CUJ has a status from `SKILL.md`. Play any CUJ still open, or ask about it. Post-merge checks are never run here (`SKILL.md`, section Post-merge checks).

## How to run one CUJ

For a CUJ the main session runs itself. A CUJ agent follows its brief instead (`assets/cuj-agent-brief.md`): a change here is checked against it.

Preconditions → action → collect exactly the evidence Phase 1 listed → assert.
Capture business IDs (order, customer, product, cart).

Signals, not footnotes: JS exceptions, unexpected 4xx/5xx, payload vs UI mismatch, missing email, DB mismatch (if ON).

`BLOCKED`: cause, unblocker, one precise ask, then continue anything not blocked.
Do not pollute the env. No bulk fixtures. No SQL writes. No sending, replying, forwarding, deleting, or labelling mail.

A UI screenshot alone is not a P0 PASS if Phase 1 required network (or DB, when ON).

## One agent per CUJ

Most UI CUJs run in a sub-agent, the CUJ agent. Snapshots, scripts and network lists stay in the agent. The main session keeps the logins, the orchestration, the checks and the verdict.

- Log in before the first CUJ agent, in the main session, with the user when the login needs them. A CUJ agent cannot ask the user anything. Then read the id of the selected page in list_pages: every brief carries it.
- The Chrome DevTools browser is shared, and its selected page is shared too: one CUJ agent at a time, P0 → P1 → P2, each report read before the next agent starts. Never two at once.
- Pages share cookies by default: one account logged in at a time. Within one priority, group the CUJs by account. Switch accounts (or log out, for a guest CUJ) in the main session between two agents.
- A fresh general-purpose agent, never a fork: a fork carries the whole conversation. Pass `model` and `effort` in the call, never left to the default: model `haiku` for a P2 CUJ whose steps write no data, whose evidence checks no payment, amount, role or permission, and that is not the only evidence for a stated acceptance criterion; model `sonnet` for every other CUJ; effort `medium`. A rerun of a `haiku` CUJ uses `sonnet`. Its prompt is the fenced block of `assets/cuj-agent-brief.md`, filled for that CUJ. Description: `QA run <CUJ-id>`.
- The main session calls Chrome DevTools only to log in or out, for the CUJs below, and for the checks of `references/troubleshooting.md`. It opens an agent's screenshot only when the user asks, or when the report contradicts itself.
- These CUJs run in the main session, not in a CUJ agent: steps that log in, log out or go through SSO; two accounts in one journey; a step that needs the user during the run (mail link, 2FA).
- The brief carries no SHA: `env behind` comes from the main session's own SHA check.
- Check each report against the Phase 1 evidence of that CUJ, minus the database and mail items. `PASS` with an item missing is not a `PASS`: rerun once, naming the missing item. Still missing: `BLOCKED`, cause `no evidence`, and the notes name the missing evidence. A `PASS` whose Signals name a fallback at a step the brief gave no `Fallback:` line is not a `PASS` either: run the CUJ in the main session.
- A report that quotes Authorization, a cookie or a token (a `token=` in a URL too): leave that value out of the chat, the QA Note and the PR comment.
- Database and mail evidence stays out of the brief. The main session collects it once a `PASS` report passes that check, before the next CUJ agent starts. A `FAIL` or `BLOCKED` report keeps its status.
- The CUJ stays `PASS` only if the database and mail items match too. A mismatch, or an expected mail still missing when the mailbox is read again 5 minutes later, is a `FAIL`, with repro, impact and suspect file as for any `FAIL`. A mismatch wins over an item that cannot be read. Database items count only when DB checks are ON; without DB access, `SKILL.md`, section Database, applies. A mailbox the main session cannot read is `BLOCKED`, cause `tool missing`.
- No usable report (empty or off format): rerun once. `BLOCKED` with cause `over budget`: rerun once only when the rerun brief gains a line the code gives for the step the report stopped at (`Selector:` or `Data:`, `assets/cuj-agent-brief.md`). No line to add, still no usable report, or the report says a step opens another tab: run the CUJ in the main session. `over budget` is never the cause shown in the chat.
- `session lost` is never the cause shown in the chat. Log in again in the main session and rerun the CUJ, once. Lost again, or the diff touches login or session code: run the CUJ in the main session, where a lost session is a signal. The login fails: `BLOCKED`, with the cause the login page shows (`env down` for 521, 503 or NXDOMAIN, `no account` otherwise).
- A report that needs a reply from the user (env change, payment probe): the main session asks, under the rules of `SKILL.md`. The agent never acts on it.
- `FAIL` or `BLOCKED` report: when `SKILL.md` says so, the main session loads `references/troubleshooting.md`, runs its checks itself, and writes the suspect file from the diff (section Suspect file).

No `Agent` tool in the session: run the CUJs in the main session, with section How to run one CUJ. Phase 2 results already given as facts: start no agent and run no step yourself. Check those results with the rules above. A rerun, a login or a mailbox read counts only when the facts report it. When a rule asks for one that the facts do not report, the CUJ is `BLOCKED` at once: the notes name the step that did not run and the evidence still missing, and the ask is that step. Its cause is the one the facts give, `no evidence` when they give none, never `session lost` or `over budget`. A lost session with no login after it is `no account`. An `over budget` with no rerun after it is `no evidence`. A `FAIL` the facts prove stays `FAIL`.

## Severity

- P0 — critical journey, data loss, security, payment, ship blocker
- P1 — intended feature broken, workaround limited
- P2 — visible, non-blocking
- P3 — cosmetic / debt

## Payment probes

A direct GET on a payment entry, return or validation endpoint (PSP return URL, express-checkout entry, legacy payment controller) can create an order. That can also send order mail. It contradicts the no-mail rule if the env talks to a real PSP or a real inbox.

Allowed without asking, only to prove server-side payment guards:

- Integration environments
- QA

Only with a test account whose email you control. An integration database may be an import of real data: never probe as, or on behalf of, a customer account you did not create or receive for this run.

Record the created order id under data created by the run.

Forbidden, no exception, until someone confirms the PSP is sandboxed and order mail does not reach a real customer:

- Preprod
- Production
- Any env whose type is unknown — treat it as production

## Front-end conflicts

If a conflict is on committed front-end bundles, resolving the Git conflict is not enough. A full front-end rebuild is mandatory before execution.

## Suspect file

Under the cut only: `path#Lxx` or `path (UNKNOWN line — <reason>)`.
