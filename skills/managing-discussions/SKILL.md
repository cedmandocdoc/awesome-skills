---
name: managing-discussions
id: 079a2482-a229-4f1f-8085-1850410ff1de
description: Keeps a discussion in files while it goes on, whatever it is about, so that a new chat can continue it without losing details and knows what the user thinks now, also after they changed their mind. Records what the user agreed to, what is only proposed, what is open, and what was dropped and why. Use only when the user names this skill, asks to save or keep a discussion ("save this discussion", "keep track of this discussion"), asks to continue a saved one ("continue the pricing discussion"), or references a discussion file (`~/.awesome-skills/managing-discussions/<project>/<discussion>/discussion.md`). A long chat alone is no reason to load it.
metadata:
  version: "1.0.1"
---

# Managing Discussions

## Setup

| Item | Kind | Required | When | Done when | How |
| --- | --- | --- | --- | --- | --- |
| Access to the discussions | user | optional | Start, Continue | Agents may read and edit `~/.awesome-skills/` without asking | Claude Code, in `~/.claude/settings.json`: add `~/.awesome-skills` to `permissions.additionalDirectories`, for reading, and `Edit(~/.awesome-skills/**)` to `permissions.allow`, for writing. Other tools: their setting for folders that agents may write to |

## Workflow

1. **Setup** — for each **Setup** row whose When covers the request, in order: Done when holds → skip; `user` → stop and print its How when required, continue without it when optional; `ask` → fill what the request answers, ask the rest together in one message, record each answer; `auto` and `static` → run.
2. **Contract** — read [discussion-contract.md](references/discussion-contract.md). It holds for the rest of the chat, not only for the first answer.
3. **Recipe** — match one **Recipes** row; open every file in its Read column.

- Only record. Don't interview the user, push for a decision, or judge an idea because this skill is loaded.
- An agreed point is no request to build it.

## Recipes

| Task | Example phrasing | Read |
| --- | --- | --- |
| Set up | "Set up managing-discussions", "Is managing-discussions ready?" | **Setup** — run Workflow step 1 for every row, then report each row's state |
| Start | "Save this discussion", "Keep track of this discussion from now on" | [starting-discussion.md](references/starting-discussion.md) |
| Continue | "Continue the pricing discussion", "Where were we with the trip?" | [continuing-discussion.md](references/continuing-discussion.md) |
