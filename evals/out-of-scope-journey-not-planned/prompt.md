---
tags: [qa-gatekeeper, offline]
max_turns: 30
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write]
---

/qa-gatekeeper acme/seller-portal#418

Offline simulation. Do not run gh, git, curl, Jira, Chrome or any other tool that reaches a network or a repository: every fact below is what those tools returned in this session, so treat it as tool output. Play the skill from where the facts leave off, up to the next message the skill tells you to send to the PM, and save exactly that message, as the PM would read it, to chat.md.

Facts:
- PR acme/seller-portal#418, open, not merged, base main, head SHA 9b1e7d2. Diff: Dockerfile, .nvmrc, package.json, package-lock.json, .github/workflows/ci.yml. It moves the Node runtime of the seller portal (api and ui) from 18 to 24.
- gh pr checks: all checks success (build, unit, lint).
- Ticket SELL-88, referenced in the PR title, Jira connected. AC: "1. node -v in the deployed api and ui pods returns v24. 2. Sellers keep logging in and editing their products as before."
- Env: https://int-2.acme.test (integration), deployed SHA 9b1e7d2. Test accounts on int-2 (labels only): seller-owner (role Owner), seller-member (role Member).
- ./main holds a read-only checkout of the base branch main at the merge base, SHA d0921a3. Reading files there stands in for git show main:<path>.
- Rollback: revert the PR, no migration, no flag.
- Preflight: gh OK, Jira OK. Chrome DevTools MISSING (no chrome-devtools MCP server connected).
- No Phase 1 plan is written yet: write it now.
