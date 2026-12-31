---
name: managing-cloudflare-application
id: 6e2a1b93-e04d-42be-a25d-b839dde4fc57
description: Puts web apps on Cloudflare Workers and keeps them there, all with the same structure — the app is set up with Cloudflare's `cf` tool, and GitHub Actions releases it on every merge, after the project's checks. Use when putting a web app online on Cloudflare, when adding or changing its database, storage, secrets or domain (`cloudflare.config.ts`), or when setting up, repairing or undoing its release.
metadata:
  version: "1.0.0"
---

# Managing Cloudflare Application

- **Definition:** makes every web app on Cloudflare, and its release to production, come out with the same structure, by settling the choices the official docs leave open.
- **In scope:** the config, databases and storage, secrets, domains, the release on every merge, and repairing or undoing a release.
- **Out of scope:** the app's own code, how Cloudflare works (its docs and its own skills explain it), and the rest of the Cloudflare account.
- **Already decided:** `cf`, on top of Cloudflare's official skill. GitHub Actions does the release.

## Setup

| Item | Kind | Required | When | Done when | How |
| --- | --- | --- | --- | --- | --- |
| Cloudflare's own skill, [`cf-cli`](https://github.com/cloudflare/skills/tree/main/skills/cf-cli) | user | required | All | It is among the project's skills or the user's, found by `name` | `npx skills add cloudflare/skills --skill cf-cli` |
| Cloudflare sign-in | user | required | All | `npx cf auth whoami` shows `"authenticated": true` | `npx cf auth login` |
| GitHub CLI and repository | user | required | All | `gh repo view` finds the repository | https://cli.github.com, then `gh auth login`; create the repository and push the project |

## Workflow

1. **Setup** — for each **Setup** row whose When covers the request, in order: Done when holds → skip; `user` → stop and print its How when required, continue without it when optional; `ask` → fill what the request answers, ask the rest together in one message, record each answer; `auto` and `static` → run.
2. **Recipe** — match one **Recipes** row; open every file in its Read column.

- Only the release changes what is online. The one exception is creating a database or storage, after the user confirms.
- The user sets every secret. Read only the names of secrets, never their values.

## Recipes

| Task | Example phrasing | Read |
| --- | --- | --- |
| Set up | "Set up managing-cloudflare-application", "Is managing-cloudflare-application ready?" | **Setup** — run Workflow step 1 for every row, then report each row's state |
| Put online, change, repair or undo | "Put this app online", "Add a database", "Use our own domain", "The release failed", "Go back to the version before" | [deploying-application.md](references/deploying-application.md) |
