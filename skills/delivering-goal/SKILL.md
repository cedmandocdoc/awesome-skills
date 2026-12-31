---
name: delivering-goal
id: 317e7227-bf0b-42d4-a288-4650802eace5
description: Delivers a goal that is too big for one chat until it is really done — an app, a feature, or a large fix. Plans the goal as phases the user confirms, has a fresh agent deliver each phase, passes on what each one learned, and adjusts the plan on the way. Verifying is a phase too, done by an agent that didn't build the work. The work can stop at any moment and continue in a new chat; goals are kept outside the repository and can be listed. Use only when the user names this skill (`/delivering-goal`, `$delivering-goal`, or "delivering-goal"), or references a goal file (`~/.awesome-skills/delivering-goal/<project>/01-mvp/goal.md`).
metadata:
  version: "5.1.1"
---

# Delivering Goal

## Setup

| Item | Kind | Required | When | Done when | How |
| --- | --- | --- | --- | --- | --- |
| Repository | auto | required | Plan, Deliver | `git rev-parse HEAD` succeeds | `git init` when there is no repository, then a first commit when there is none |
| Access to the goals | user | optional | Plan, Deliver | Agents may read and edit `~/.awesome-skills/` without asking | Claude Code, in `~/.claude/settings.json`: add `~/.awesome-skills` to `permissions.additionalDirectories`, for reading, and `Edit(~/.awesome-skills/**)` to `permissions.allow`, for writing. Other tools: their setting for folders that agents may write to |

## Workflow

1. **Setup** — for each **Setup** row whose When covers the request, in order: Done when holds → skip; `user` → stop and print its How when required, continue without it when optional; `ask` → fill what the request answers, ask the rest together in one message, record each answer; `auto` and `static` → run.
2. **Contract** — read [goal-contract.md](references/goal-contract.md).
3. **Recipe** — match one **Recipes** row; open every file in its Read column.

- Never invent a part of the goal. Ask.

## Recipes

| Task | Example phrasing | Read |
| --- | --- | --- |
| Set up | "Set up delivering-goal", "Is delivering-goal ready?" | **Setup** — run Workflow step 1 for every row, then report each row's state |
| List | "List all goals", "Which goals are open?", "List the goals of every project" | [listing-goals.md](references/listing-goals.md) |
| Plan | "Plan this goal", "Replan goal 04" | [planning-goal.md](references/planning-goal.md) |
| Deliver | "Deliver this goal", "Build it until it's done", "Continue goal 04", "Deliver only the next phase", "Verify goal 04", "Is goal 04 really done?" | [delivering-goal.md](references/delivering-goal.md) |
