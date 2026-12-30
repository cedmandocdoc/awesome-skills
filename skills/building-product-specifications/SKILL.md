---
name: building-product-specifications
id: c4912b84-e88f-4515-8c83-e99288abca07
description: Settles the product decisions that are costly to change before building, and writes each one down once in short markdown specs — a PRD for the product (constraints, key entities, roles, business rules, journeys, expected scale, features in build order), an FRD per feature (requirements, access, statuses, screens), and a TRD for the system (stack, data, external services, environments). Use only when the user names this skill (`/building-product-specifications`, `$building-product-specifications`, or "building-product-specifications"), or references a spec file under a marked docs root (`@docs/prd.md`, `@docs/features/checkout/frd.md`).
metadata:
  version: "3.0.0"
---

# Building Product Specifications

- **Definition:** settles the product decisions that are costly to change before building, and writes each one down once, so that whoever designs, builds or tests the product doesn't have to guess.
- **In scope:**
  - The product: why, for whom, its constraints, key entities, roles, business rules, journeys, expected scale, and what is built first.
  - Each feature: what people can do, who may do it, who or what comes first, statuses, and its screens: what each one shows and asks for.
  - The system: stack, data, the external services it uses, and environments.
  - Contradictions between these documents.
- **Out of scope:** usual behavior, such as loading and error messages (whoever builds it decides), look and wording that the user didn't give (the design decides), code, files and queries (the skills for the stack decide), and planning and doing the work.
- **Already decided:** three documents: PRD, FRD and TRD. A feature gets its own TRD only when its core is hard. One table of open decisions, with recommended answers, comes before writing. Specs hold facts, not code, and only what differs from the usual. Each decision has its reason beside it. No revision numbers or changelogs. It ends with a check for contradictions, and a list of what the agent decided alone.

## Setup

| Item | Kind | Required | When | Done when | How |
| --- | --- | --- | --- | --- | --- |
| Docs root | auto | required | All | [spec-contract.md](references/spec-contract.md) → **Docs root** finds it | Copy [`assets/index.md`](assets/index.md) to `docs/index.md`. `docs/` already holds something else → ask which folder to use |
| Standing rule | auto | required | All | The repository's `AGENTS.md` has the line | Add "`<docs-root>/` follows building-product-specifications; load it before changing files there." |

## Workflow

1. **Setup** — for each **Setup** row whose When covers the request, in order: Done when holds → skip; `user` → stop and print its How when required, continue without it when optional; `ask` → fill what the request answers, ask the rest together in one message, record each answer; `auto` and `static` → run.
2. **Contract** — read [spec-contract.md](references/spec-contract.md).
3. **Recipe** — match one **Recipes** row; open every file in its Read column.

- Write no application code unless the user asks for it in the same message.

## Recipes

| Task | Example phrasing | Read |
| --- | --- | --- |
| Set up | "Set up building-product-specifications", "Is building-product-specifications ready?" | **Setup** — run Workflow step 1 for every row, then report each row's state |
| Whole app | "Write the specs for this app" | [creating-prd.md](references/creating-prd.md) first. Once the user agrees to the PRD: [creating-trd.md](references/creating-trd.md), then [creating-frd.md](references/creating-frd.md) for each feature in build order |
| PRD | "Draft a PRD", "Write down who uses this and what we build first", "Add a role" | [creating-prd.md](references/creating-prd.md) |
| FRD | "Write an FRD for checkout", "User stories for checkout", "UI specs for checkout", "Change the refund rule" | [creating-frd.md](references/creating-frd.md) |
| TRD | "System architecture", "Which services do we use?", "Technical design for the pricing engine" | [creating-trd.md](references/creating-trd.md) |
