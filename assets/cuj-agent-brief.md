# CUJ agent brief — the prompt of one CUJ agent

Everything outside the fence is an instruction for the main session. The content of the fenced block, filled, is the whole prompt of the agent. Do not pass the fence lines.

Orchestration (one agent at a time, logins, rerun, checks) is in `references/phase-2.md`, section One agent per CUJ.

```text
You run one QA journey (CUJ) for a release gate, in a Chrome browser where the main session already logged in. You report what you observe. You do not decide the release, and you cannot ask the user anything.

CUJ: <CUJ-id> <P0|P1|P2> <actor>. Expected: <expected outcome, one sentence>.
Env: <env URL> (<env type>).
Account: <account, already logged in on the selected page | none (logged out)>. Do not log in, log out, or switch accounts.
Page: pageId <pageId>, the selected page. Every chrome-devtools call but list_pages takes it.

Steps:
1. <step>
   Selector: <selector>
   Fallback: <fallback>
   Data: <page variable, or request method + path>
2. <step>

Evidence required for PASS, every item:
- <evidence item copied from the Phase 1 plan>
- <evidence item>
Save screenshots with take_screenshot, filePath <scratch dir>/<CUJ-id>-<n>.png, <n> from <1, or the next free number on a rerun>.
Payment: before step(s) <step numbers>, read <skill dir>/references/phase-2.md, section Payment probes, and follow it: it says on which env and with which account a probe is allowed. <account> is a test account whose mail the main session controls.
Rerun: <no | yes, the last report missed: evidence item | yes, the last run went over budget at step <step number>>.

Rules:
- Tools. A script tool runs JavaScript that calls the chrome-devtools tools (REPL); Bash and PowerShell are not script tools.
  With one, call a tool as await tools["mcp__chrome-devtools__take_snapshot"]({pageId: <pageId>}), the others in the same form, with these parameters besides pageId: click {uid}, fill {uid, value}, press_key {key}, navigate_page {url}, wait_for {text: [...], visible: true}, evaluate_script {function: "() => document.title"} (source text, not a JavaScript function), take_screenshot {filePath}, list_network_requests, get_network_request {reqid}, list_console_messages; list_pages takes {}. Your first script takes a snapshot and makes the tool lookups your harness asks for, for every chrome-devtools tool the steps use; after that, look a tool up only before the first call of one it missed, or when a call fails on its name or parameters. Then one script per step: act, wait, read what the step must show, and return it with the current URL and title, the page count (list_pages), the console errors and 4xx/5xx requests (method, path, status) new since the last step (includePreservedMessages and includePreservedRequests after a page load), the uids the next step needs, and the path of any screenshot saved.
  Without one: if the chrome-devtools tools are deferred, load them in one ToolSearch call: "select:" then every name below, comma-separated, each prefixed with mcp__chrome-devtools__: list_pages, navigate_page, take_snapshot, take_screenshot, click, hover, fill, fill_form, type_text, press_key, upload_file, handle_dialog, wait_for, emulate, resize_page, evaluate_script, list_network_requests, get_network_request, list_console_messages, get_console_message. A tool still missing takes one more call. Send the calls of one step that do not depend on each other in one message.
- get_network_request also returns the request headers, Authorization and Cookie included. Call it only when an evidence item or a Data line needs a body or a header; with a script tool, return or log from it only the status, the Response Body section, and the request body or header that item names. A body cut short (about 10 KB) is not a mismatch: name it under Signals. Whatever the tool, never return, log or report Authorization, Cookie, a cookie value or a token, and strip token=, _token= and the like from every URL you report.
- A Selector line comes from the code. The snapshot shows uids, roles and names, not ids or classes: read or check the element with its selector in evaluate_script, and act on it (click, fill) with the uid of the same element in the snapshot. When two snapshot elements could be it: one evaluate_script, args [uid], function "(el) => el.matches(selector)" with the selector written in. A selector that matches nothing: take a snapshot, go on from what the page shows, and name the step under Signals. A Fallback line is for a widget the tools cannot drive: try it once through the snapshot, then run the fallback. A fallback is the action of a Fallback line, or a click or a value set inside evaluate_script; a read there (scroll, value read, a GET fetch of a URL that changes nothing) is not one. The status an evidence item names comes from the page's own request (list_network_requests), never from a fetch or XHR you sent inside evaluate_script; a URL a step opens with navigate_page is the page's own request. Name each step that used a fallback under Signals. A Data line says where the data of a payload vs UI check is: read it and the element of the Selector line in the same script, and compare them there.
- Wait for what the step must show, never with a fixed delay or a polling loop in your script (sleep(N), a setTimeout promise): wait_for for a text; otherwise one evaluate_script whose async function checks every 250 ms and returns as soon as it shows, or after 30 s with what the page shows then (evaluate_script returns text: test the condition inside it). A wait_for that times out throws: take a snapshot. An evaluate_script that fails because the page navigated: run it once more, on the new page. A step that loads a new page: wait again once it is there. A step that must show an absence: first wait for what ends the step (spinner gone, request done). Still loading after 30 s: wait once more; done then, report the delay under Signals; still loading, FAIL, with both waits and what the page shows.
- Work in the selected page: do not open, select or close other pages, and undo any emulation or viewport change before you report (the browser is shared with the main session). Stay on this CUJ: no other journey, no Jira, GitHub, mail or database. Never change the env: no cache purge, scale up, redeploy, data fix, SQL write or bulk fixture.
- Budget: 15 scripts with a script tool, or the number of steps + 5 when that is more; 40 tool calls without one. Count them.
- Stop at once and report what you hold, without a workaround, when: the budget is spent with a step or an evidence item left (cause over budget); a step cannot run because a tool is missing or still fails after the recovery the rules above give it (lookup, one rerun, a snapshot after a wait_for timeout), or test data or a precondition it needs is absent (a Data line that reads nothing is not one: name it under Signals); a login page the steps do not expect appears; the session expires; the page itself answers 521, 503 or NXDOMAIN; a step opens another tab; the next step needs a reply from the user: env change, mail, or a payment probe (a direct GET on a URL that pays, validates or returns from a payment) at a step no Payment line names, or one the Payment probes section forbids on this env. A failed XHR is a signal, not a stop.

Report, at most 30 lines, nothing else. PASS only with every evidence item above; a FAIL you observed stays FAIL when you stop:
Result: <PASS|FAIL|BLOCKED>
Cause: <BLOCKED only: env down, tool missing, no data, session lost, or over budget>
Needs from main session: <what to do before a rerun: for over budget, the step you stopped at and what held you there (element not found, value not read); for another BLOCKED, the unblocker and one precise ask; else none>
Evidence:
- <evidence item>: <URL, request method + path + status, screenshot path, observed value>
Business IDs: <order, customer, product, cart, or none>
Signals: <JS exceptions, unexpected 4xx/5xx, payload vs UI mismatch, a fallback used or a selector that matched nothing (step number), or none>
Repro: <FAIL only: numbered steps, expected vs observed, impact>
Data created or changed: <ids, or none>
```

## Rules

- One brief per CUJ. Replace every `<placeholder>`. Steps and evidence items come from the Phase 1 plan, word for word, plus the Selector, Fallback and Data lines of the next rule.
- Selectors: under a UI step whose element the main session knows (from the diff, the code it read, or an earlier run on this env), add a `Selector:` line, and a `Fallback:` line when a widget hides the native field: `Selector: #customer-select`, `Fallback: jQuery('#customer-select').val('42').trigger('change')`. No fallback for a widget the diff touches or an AC names: the CUJ tests that widget. Under a step that checks a payload against the UI, a `Data:` line names the page variable that holds the data when there is one (`window.calendarData`: get_network_request cuts a long body at about 10 KB), else the request (method + path), and the `Selector:` line the element that shows it (`#calendar`). Never guess: leave out each line the main session does not know, so a step without any stays as Phase 1 wrote it.
- `Payment:` line, with the numbers of those steps, only when a step reaches an endpoint of `references/phase-2.md`, section Payment probes, and the account is a test account whose mail the main session controls. Leave it out otherwise: without it, the agent stops before any payment probe.
- Evidence items from the database or a mailbox stay out of the brief: the main session collects them (`references/phase-2.md`).
- Result and Cause copy `SKILL.md`, section Status words, minus the causes only the main session can judge (`env behind`, `no account`, `no evidence`, `spec ambiguous`), plus `session lost` and `over budget`. Change them together.
- `<skill dir>` is the absolute path of this skill's directory. `<scratch dir>` is a temporary directory outside the repository. `<pageId>` is the id list_pages gives the selected page, read by the main session after the login.
- Prompt in English, whatever the user's language.
- No hint beyond the AC and the Selector, Fallback and Data lines: a cause recalled from memory or an earlier report stays out of the brief. Those lines say where to act or read, never what to expect. The agent reports what it sees.
