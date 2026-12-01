---
name: shaping-product
id: a8141050-1922-4e70-b78f-68f49ad61bce
description: >-
  Shapes the right product for an audience's job before it is mocked up or
  built: benchmarks the best products for that job, draws the job's core object
  as a signature view (never a list or a plain card), maps the whole system
  (modules, roles, rules) or completes one it is given, picks the hero flow through that view and, when asked, up to 3 glimpses of other modules, and sets the
  product's identity (persona, signature component, colour, type, imagery,
  material, motion, sound), shown as three style tiles the user picks by looking.
  Writes a concept.md and a DESIGN.md-format design.md that a mockup or a build
  follows. Use only when the user names this skill (`/shaping-product`,
  `$shaping-product`, or "shaping-product"), or references a file under a
  marked concept root (`@concept/concept.md`).
version: 1.3.0
---

# Shaping Product

## Setup

| Item | Kind | Required | When | Done when | How |
| --- | --- | --- | --- | --- | --- |
| Root path and intention | ask | required | All | [concept-contract.md](references/concept-contract.md) → **Resolve concept root** finds a root for the request's product | Ask for the folder (default `concept/`) and the product it shapes (one short phrase: who, and the job); missing or empty → use it, else ask for another path; recorded as the root's location and its `product` and `intention` |
| Root marker | static | required | All | `<concept-root>/index.md` carries [concept-contract.md](references/concept-contract.md) → **Author signature** | Write `index.md` from [`assets/index.md`](assets/index.md) with `product` and `intention` |
| Web search and fetch | user | required | Shape or reshape | The harness offers web search and page fetch tools | Run in a harness with web access, such as Claude Code |
| Playwright Chromium | user | optional | Shape or reshape | `npx -y playwright screenshot about:blank <tmp>/check.png` succeeds | `npx -y playwright install chromium` |

## Workflow

1. **Setup** — for each **Setup** row whose When covers the request, in order: Done when holds → skip; `user` → stop and print its How when required, continue without it when optional; `ask` → fill what the request answers, ask the rest together in one message, record each answer; `auto` and `static` → run.
2. **Contract** — read [concept-contract.md](references/concept-contract.md).
3. **Recipe** — match one **Recipes** row; open every doc in its Read column.

- Writes only under the concept root; the screens are a mockup's or a build's job.

## Recipes

| Intent | Example phrasing | Read |
| --- | --- | --- |
| Set up | "Set up shaping-product", "Is shaping-product ready?" | **Setup** — run Workflow step 1 for every row, then report each row's state |
| Shape or reshape | "/shaping-product a patient record system for a dental clinic", "shape this idea: …", "reshape the cake orders app", "another direction for the core view", a reference to `@concept/concept.md` | [creating-concept.md](references/creating-concept.md) |
