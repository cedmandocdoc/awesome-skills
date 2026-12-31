# Writing skills for this repository

This repository is a **catalog of installable agent skills** under `skills/`. Users download or copy a skill into their agent environment (for example `~/.cursor/skills/` or `.cursor/skills/`). Skills here are **not** loaded automatically by this repo.

When creating, updating, or reviewing a skill under `skills/`, follow [managing-skills](skills/managing-skills/SKILL.md). It works for any skill; the rules below are extra and hold for this catalog only.

## Catalog rules

- **Each skill installs on its own.** Links stay inside the skill's folder. Name another skill by its GitHub URL, and find an installed one by `name` and `id`.
- **`id` in the frontmatter:** a UUID v4, made once with `uuidgen | tr A-Z a-z`. Never reuse or change it.
- **`README.md`:** one row per skill.

A skill written before managing-skills 5.0.0 has older sections. Keep them in a small change; use the new structure when the skill is reworked.

## What goes in a skill

Agree with the user first on what the skill is for, in one sentence. The `description` starts with it and then says when to use the skill. Together with the name, it is all an agent reads [before it picks a skill](https://agentskills.io/skill-creation/optimizing-descriptions).

A line goes in only when all three are true:

1. The skill needs it to do what that sentence says.
2. An agent would normally not get it right without it, and the official docs don't already settle it. Link the docs instead of repeating them.
3. It guides how things are structured. It doesn't lay out every case, fix an edge case, or say how to write something code by code.

What the user has decided, such as the folder structure, always goes in. The rest follows the official docs first, then researched best practice.

When unsure, leave the line out. Add it when an agent goes wrong without it.

A review judges every line, and every line it wants to add, by this section. It doesn't reopen what the user decided.

## Before delivering

Read every edited file again with the three questions above.

Run `python3 scripts/lint-skills.py <skill-name>` on every edited skill and fix its errors. For a skill in the new structure, also run `python3 skills/managing-skills/scripts/check-skill.py skills/<skill-name>`.
