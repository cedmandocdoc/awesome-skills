---
name: finding-idea
id: 96497f95-a4aa-4cbd-a080-cd0b1ec348b8
description: >-
  Finds the software system a trade needs, from real problems: collects the
  trade's own words from public pages (reviews of the tools it uses, news,
  archived forums, posts the user pastes), saves each page and checks every
  quote against it by script, admits a problem only with enough quotes, sizes
  the market (how many such businesses, what they pay today, who decides),
  ranks the problems, and turns the top ones into systems: the loop every
  business of the trade runs, its core record, the modules and the records
  that pass between them, the wedge module, the hero flow that carries the top
  problem, and the angles to pitch it by. Writes them to an idea
  root. Use only when the user names this skill (`/finding-idea`,
  `$finding-idea`, or "finding-idea"), or references a file under a marked
  idea root (`@idea/idea.md`).
version: 2.2.0
---

# Finding Idea

## Setup

| Item | Kind | Required | When | Done when | How |
| --- | --- | --- | --- | --- | --- |
| Web search and fetch | user | required | All | The harness offers web search and page fetch tools | Run in a harness with web access, such as Claude Code |
| Node.js 20+ | user | required | All | `node --version` prints v20 or later | https://nodejs.org |
| pdftotext | user | optional | Find ideas, Update an idea | `pdftotext -v` prints a version | `brew install poppler` (macOS) or `apt install poppler-utils`; without it a PDF source (a register, an annual report) is unreachable |
| Root path and scope | ask | required | Find ideas | [idea-contract.md](references/idea-contract.md) → **Resolve idea root** finds a root for the request's trade | Ask for the folder (default `idea/`) and the trade and market it studies (no trade known → [creating-idea.md](references/creating-idea.md) → step 1 proposes trades first); missing or empty → use it, else ask for another path; recorded as the root's location and its `trade` and `market` |
| Root marker | static | required | Find ideas | `<idea-root>/index.md` carries [idea-contract.md](references/idea-contract.md) → **Author signature** | Write `index.md` from [`assets/index.md`](assets/index.md) with `trade` and `market`, and `evidence/.gitignore` from [`assets/evidence.gitignore`](assets/evidence.gitignore) |

## Workflow

1. **Setup** — for each **Setup** row whose When covers the request, in order: Done when holds → skip; `user` → stop and print its How when required, continue without it when optional; `ask` → fill what the request answers, ask the rest together in one message, record each answer; `auto` and `static` → run.
2. **Contract** — read [idea-contract.md](references/idea-contract.md).
3. **Recipe** — match one **Recipes** row; open every doc in its Read column.

- Reads public pages only: no logins, no unpublished endpoints, no paid APIs, no reader or proxy services; a page that refuses is skipped, never worked around.
- Writes only under the idea root; posts and sends nothing.

## Recipes

| Intent | Example phrasing | Read |
| --- | --- | --- |
| Set up | "Set up finding-idea", "Is finding-idea ready?" | **Setup** — run Workflow step 1 for every row, then report each row's state |
| Find ideas | "/finding-idea dental clinics in the Philippines", "/finding-idea systems for salons", "check this idea: …", "/finding-idea" | [creating-idea.md](references/creating-idea.md) |
| Update an idea | "Here are posts from a Facebook group: …", "add this source", "pick system 2", "map system 1 again", a reference to `@idea/idea.md` | [updating-idea.md](references/updating-idea.md) |
