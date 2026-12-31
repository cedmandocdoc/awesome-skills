---
name: building-product-specifications
id: c4912b84-e88f-4515-8c83-e99288abca07
description: Guides writing a complete product spec in short markdown — a PRD for the product, an FRD per feature, and a TRD for the system. Use when the user asks for a PRD, FRD, TRD, or the product specs of an app or a feature, or before changing a spec file under a marked docs root (`docs/prd.md`, `docs/features/checkout/frd.md`).
metadata:
  version: "5.1.0"
---

# Building Product Specifications

## Setup

| Item | Kind | Required | When | Done when | How |
| --- | --- | --- | --- | --- | --- |
| Docs root | auto | required | All | [spec-contract.md](references/spec-contract.md) → **Docs root** finds it | Copy [`assets/index.md`](assets/index.md) to `docs/index.md`. `docs/` already holds something else → ask which folder to use |
| Standing rule | auto | required | All | The repository's `AGENTS.md` has the line | Add "`<docs-root>/` says what this product does. Read its `index.md` before building. It follows building-product-specifications; load it before changing files there." |

## Workflow

1. **Setup** — for each **Setup** row whose When covers the request, in order: Done when holds → skip; `user` → stop and print its How when required, continue without it when optional; `ask` → fill what the request answers, ask the rest together in one message, record each answer; `auto` and `static` → run.
2. **Contract** — read [spec-contract.md](references/spec-contract.md).
3. **Recipe** — match one **Recipes** row; open every file in its Read column.

- Write no application code unless the user asks for it in the same message.
- Use the other skills that fit the content. They say what is good; this skill says where it goes.

## Recipes

| Task | Example phrasing | Read |
| --- | --- | --- |
| Set up | "Set up building-product-specifications", "Is building-product-specifications ready?" | **Setup** — run Workflow step 1 for every row, then report each row's state |
| Whole app | "Write the specs for this app" | [creating-prd.md](references/creating-prd.md) first. Once the user agrees to the PRD: [creating-trd.md](references/creating-trd.md), then [creating-frd.md](references/creating-frd.md) for each feature in build order |
| PRD | "Draft a PRD", "Write down who uses this and what we build first", "Add a role" | [creating-prd.md](references/creating-prd.md) |
| FRD | "Write an FRD for checkout", "User stories for checkout", "UI specs for checkout", "Change the refund rule" | [creating-frd.md](references/creating-frd.md) |
| TRD | "System architecture", "Which services do we use?", "Technical design for the pricing engine" | [creating-trd.md](references/creating-trd.md) |
