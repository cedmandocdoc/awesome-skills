---
name: <skill-name>
description: <What it does>. Use when <the words and files a request would contain>.
metadata:
  version: "1.0.0"
---

# <Skill Name>

<Nothing to install, sign in to, or answer: leave out Setup, step 1, and the "Set up" recipe. No contract: leave out step 2.>

## Setup

| Item | Kind | Required | When | Done when | How |
| --- | --- | --- | --- | --- | --- |

## Workflow

1. **Setup** — for each **Setup** row whose When covers the request, in order: Done when holds → skip; `user` → stop and print its How when required, continue without it when optional; `ask` → fill what the request answers, ask the rest together in one message, record each answer; `auto` and `static` → run.
2. **Contract** — read [<noun>-contract.md](references/<noun>-contract.md).
3. **Recipe** — match one **Recipes** row; open every file in its Read column.

- <A limit that holds for every task>

## Recipes

| Task | Example phrasing | Read |
| --- | --- | --- |
| Set up | "Set up <skill-name>", "Is <skill-name> ready?" | **Setup** — run Workflow step 1 for every row, then report each row's state |
| <Task> | "<What a user would say>" | [<verb>-<noun>.md](references/<verb>-<noun>.md) |
