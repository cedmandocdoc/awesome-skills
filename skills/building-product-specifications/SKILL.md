---
name: building-product-specifications
id: c4912b84-e88f-4515-8c83-e99288abca07
description: Guides writing a complete product spec, and shows it as screens that people can open. The spec is short markdown — a PRD for the product, an FRD per feature, a TRD for the system, and a design.md for the look and the wording rules — and a board in the browser draws its screens, user flows and design system, with drafts to choose from. Use only when the user names this skill (`/building-product-specifications`, `$building-product-specifications`, or "building-product-specifications"), or references a file under a marked docs root (`@docs/prd.md`, `@docs/features/checkout/frd.md`, `@docs/design.md`, a `.design.ts` file).
metadata:
  version: "4.0.0"
---

# Building Product Specifications

- **Definition:** a guide to writing a complete product spec, and to showing it as screens that people can open.
- **In scope:** the product, each feature and the system; the look and the wording rules; a board with the screens, user flows, design system and drafts.
- **Out of scope:** code, files and task lists; rules for good design, which come from the user or a design skill.
- **Already decided:** the words decide, and the board shows them. The skill works out what it is given: it doesn't judge the idea. It asks what is costly to change, decides the rest and lists it. The user chooses the look from drafts. The board is optional. Nothing moves unless the user asks.

## Setup

| Item | Kind | Required | When | Done when | How |
| --- | --- | --- | --- | --- | --- |
| Docs root | auto | required | All | [spec-contract.md](references/spec-contract.md) → **Docs root** finds it | Copy [`assets/index.md`](assets/index.md) to `docs/index.md`. `docs/` already holds something else → ask which folder to use |
| Standing rule | auto | required | All | The repository's `AGENTS.md` has the line | Add "`<docs-root>/` says what this product does and how it looks. Read its `index.md` before building. It follows building-product-specifications; load it before changing files there." |
| Node.js 22.12 or later | user | required | Look, Board | `node --version` reports it | https://nodejs.org |
| Board | static | required | Look, Board | The files in `<docs-root>/board/` match [`assets/board/`](assets/board/) | Copy everything in it, dotfiles too, but keep a `system/base.css` that is already there. Then `npm install` there |

## Workflow

1. **Setup** — for each **Setup** row whose When covers the request, in order: Done when holds → skip; `user` → stop and print its How when required, continue without it when optional; `ask` → fill what the request answers, ask the rest together in one message, record each answer; `auto` and `static` → run.
2. **Contract** — read [spec-contract.md](references/spec-contract.md).
3. **Recipe** — match one **Recipes** row; open every file in its Read column.

- Write no application code unless the user asks for it in the same message.
- Use the other skills that fit the content, such as one for design. They say what is good; this skill says where it goes.

## Recipes

| Task | Example phrasing | Read |
| --- | --- | --- |
| Set up | "Set up building-product-specifications", "Is building-product-specifications ready?" | **Setup** — run Workflow step 1 for every row, then report each row's state |
| Whole app | "Write the specs for this app" | [creating-prd.md](references/creating-prd.md) first. Once the user agrees to the PRD: [creating-trd.md](references/creating-trd.md), then [creating-frd.md](references/creating-frd.md) for each feature in build order. Offer the look and the board at the end |
| PRD | "Draft a PRD", "Write down who uses this and what we build first", "Add a role" | [creating-prd.md](references/creating-prd.md) |
| FRD | "Write an FRD for checkout", "User stories for checkout", "UI specs for checkout", "Change the refund rule" | [creating-frd.md](references/creating-frd.md) |
| TRD | "System architecture", "Which services do we use?", "Technical design for the pricing engine" | [creating-trd.md](references/creating-trd.md) |
| Look | "Design this app", "What should it look like?", "Change the colors" | [board-contract.md](references/board-contract.md), [choosing-look.md](references/choosing-look.md), then [drawing-board.md](references/drawing-board.md) when the user asked for screens too |
| Board | "Show me the screens", "Draw checkout", "Make the headline shorter", "Show me other ideas for this page" | [board-contract.md](references/board-contract.md), [drawing-board.md](references/drawing-board.md) |
