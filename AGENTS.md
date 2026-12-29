# Writing skills for this repository

This repository is a **catalog of installable agent skills** under `skills/`. Users download or copy a skill into their agent environment (for example `~/.cursor/skills/` or `.cursor/skills/`). Skills here are **not** loaded automatically by this repo.

When creating, updating, or reviewing a skill under `skills/`, follow [managing-skills](skills/managing-skills/SKILL.md). It works for any skill; the rules below are extra and hold for this catalog only.

## Catalog rules

- **Each skill installs on its own.** Links stay inside the skill's folder. Name another skill by its GitHub URL, and find an installed one by `name` and `id`.
- **`id` in the frontmatter:** a UUID v4, made once with `uuidgen | tr A-Z a-z`. Never reuse or change it.
- **`agents/openai.yaml`:** `display_name`, `short_description`, and a `default_prompt` that uses `$<skill-name>`. Keep it in line with the `description`.
- **`README.md`:** one row per skill.

A skill written before managing-skills 5.0.0 has older sections. Keep them in a small change; use the new structure when the skill is reworked.

## Before delivering

A line earns its place when removing it would change what the agent does. Read every edited file again with that question.

Run `python3 scripts/lint-skills.py <skill-name>` on every edited skill and fix its errors. For a skill in the new structure, also run `python3 skills/managing-skills/scripts/check-skill.py skills/<skill-name>`.
