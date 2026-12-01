# Updating Idea

## Overview

**Authoring mode.** Changes an existing idea root: adds evidence (posts the user pastes, a source the user names), records the user's pick, or maps a system again. Writes only under the root.

## Prerequisites

Per [idea-contract.md](./idea-contract.md): **Resolve idea root**, **Evidence**, **Evidence gate**, **Ranking**, **Scripts**.

## Guidelines

### 1. Resolve the root

Per [idea-contract.md](./idea-contract.md) → **Resolve idea root**; read `index.md`, `idea.md` and `evidence/quotes.json`.

### 2. Apply the change

| Change | Do |
| --- | --- |
| Pasted posts | Save each paste per [sourcing-evidence.md](./sourcing-evidence.md) → **Pasted posts**; add its quotes to `quotes.json`; then the rows below from **Check** on |
| A new source | Save it per [sourcing-evidence.md](./sourcing-evidence.md) → **Save, then read**; add its quotes; then the rows below from **Check** on |
| Check | Run `check-quotes.mjs`; move each problem between **Problems** and **Unconfirmed** per its gate line |
| Re-rank | Score a newly confirmed problem per **Ranking**; rewrite **Ranking** |
| Re-map | A system whose problems changed, or that the user asks for again: run [mapping-system.md](./mapping-system.md) for it |
| Pick | Write the system's name into `picked` in `index.md` and `idea.md` |

### 3. Confirm to the user

Reply with what changed: quotes added and verified, each changed problem's gate line, the ranking's changes, a re-mapped system in a few lines, or the pick and its system in a few lines (loop, modules, core record, wedge, hero flow).
