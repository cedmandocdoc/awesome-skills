# Rendering Promotions

## Overview

**Execution mode.** Renders the delivered set of promotions that already exist, as they are, into each one's `renders/`: every promotion in the repository, one root's, a few promotions, or only those with nothing rendered yet. It changes no source and makes no paid call. A new ratio, a new cut or a change to a scene is **Make or change a video**. A video's frame-0 cover, caption file and stem stay with [making-film.md](./making-film.md) → **9. Render and hand over**.

## Prerequisites

Per [promotion-contract.md](./promotion-contract.md) → **Output layout**, **Resolve promotions root**. The script is [`../scripts/render-promotions.mjs`](../scripts/render-promotions.mjs), run from the repository, `<skill>` being this skill's folder.

## Guidelines

### 1. Resolve the request

| Request | Arguments |
| --- | --- |
| Every promotion | none |
| Only what isn't rendered yet (a fresh clone or worktree) | `--missing` |
| One root | its folder (`promotions/`), or its folder's name (`crew-payroll`) |
| One promotion, or a few | each one's folder, or `<root folder>/<NN-slug>` or its start (`crew-payroll/01`) |

Arguments combine: `promotions/ --missing`.

### 2. Render

Run `node <skill>/scripts/render-promotions.mjs <arguments>` in the background. It prints the plan, then renders one promotion after another in its own folder:

| Runs | Writes into `renders/` |
| --- | --- |
| `npx --yes hyperframes@<the folder's pin> render --quality delivery` on `index.html`, then on each further root composition `<name>.html` | `<NN-slug>-<ratio>.mp4`, `<NN-slug>-<name>-<ratio>.mp4` |

Each output replaces the file of the same name; nothing else in `renders/` is removed. A failed render prints the tail of its log, and the run goes on to the next promotion.

### 3. Confirm to the user

- What rendered, per promotion, with the time each took
- What failed and why
- The shortcut **Setup** → **Render script** added, when it did: `npm run promo:render -- <arguments>`
