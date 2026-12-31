---
name: building-design
id: caa2ddd5-c78f-41af-8a9d-1af7973d08ac
description: Gives the design of an app or a site one structure — a design.md with the colors, type, spacing and wording rules, and components, screens, user flows and drafts drawn in React on a board in the browser — so that people can see it and an implementer knows exactly what it looks like. It works from any input, even one sentence. Use only when the user names this skill (`/building-design`, `$building-design`, or "building-design"), or references a file under a marked design root (`@design/design.md`, a `.design.ts` file).
metadata:
  version: "5.0.0"
---

# Building Design

- **Definition:** gives a design one structure: a `design.md`, components and screens on a board, so that people can see it and an implementer knows exactly what it looks like.
- **In scope:** where each part of a design goes, how screens, components, user flows and drafts are shown, and how an implementer reads them.
- **Out of scope:** what the design should be, which comes from the user and the agent; what the product does; the code of the real app.
- **Already decided:** it works from any input, and asks for no document. The skill has no opinion on what looks good or which screens and states there should be. The drawings are React, in a viewer in the browser. One design per product, web and phone together.

## Setup

| Item | Kind | Required | When | Done when | How |
| --- | --- | --- | --- | --- | --- |
| Node.js 22.12 or later | user | required | All | `node --version` reports it | https://nodejs.org |
| Design root | auto | required | All | [design-contract.md](references/design-contract.md) → **Design root** finds it | Copy [`assets/index.md`](assets/index.md) to `design/index.md`. `design/` already holds something else → ask which folder to use |
| Viewer | static | required | All | The files in the design root match [`assets/app/`](assets/app/) | Copy everything in it to the design root, dotfiles too, but keep a `system/base.css` that is already there. Then `npm install` there |
| Standing rule | auto | required | All | The repository's `AGENTS.md` has the line | Add "`<design-root>/` holds how this product looks. Read its `index.md` before building a screen. It follows building-design; load it before changing files there." |

## Workflow

1. **Setup** — for each **Setup** row whose When covers the request, in order: Done when holds → skip; `user` → stop and print its How when required, continue without it when optional; `ask` → fill what the request answers, ask the rest together in one message, record each answer; `auto` and `static` → run.
2. **Contract** — read [design-contract.md](references/design-contract.md).
3. **Recipe** — match one **Recipes** row; open every file in its Read column.

- Design as you would without this skill: from the user's words, what they gave, and what you know. The skill only says where the result goes.
- Write only in the design root, apart from the standing rule.

## Recipes

| Task | Example phrasing | Read |
| --- | --- | --- |
| Set up | "Set up building-design", "Is building-design ready?" | **Setup** — run Workflow step 1 for every row, then report each row's state |
| Draw | "Design this app", "Draw the checkout", "Make the headline shorter", "Change the colors" | [drawing-design.md](references/drawing-design.md) |
| Compare | "Show me three ideas for the login page", "What else could this button look like?", "I take B" | [comparing-drafts.md](references/comparing-drafts.md) |
