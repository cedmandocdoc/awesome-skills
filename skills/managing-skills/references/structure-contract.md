# Structure Contract

## Overview

The folders, names, and sections that every skill gets.

## Guidelines

### Folder

```text
<skill-name>/
  SKILL.md        — sends the agent to the right file
  references/     — contracts and guides
  assets/         — files to copy, when there are any
  scripts/        — programs to run, when there are any
```

### Where things go

| Content | Place |
| --- | --- |
| Every task needs it | A contract, `<noun>-contract.md` |
| One task needs it | That task's guide, `<verb>-<noun>.md` |
| Only some cases of a task need it | Its own guide, linked where the case comes up |

When every task needs the same rules, the skill is one guide with one recipe, and no contract.

A skill grows by a line in a file, then by a new guide with its row in `SKILL.md`. When a file starts to serve two moments, such as setting something up once and using it every day, split it.

### Names

| Thing | Rule |
| --- | --- |
| Skill, folder | The same verb-led name, lowercase with hyphens, at most 64 characters: `writing-invoices` |
| Guide | Named after the task: `choosing-colors.md` |
| Title | The filename, with spaces and capitals: `# Choosing Colors` |

### SKILL.md

Start from [`../assets/skill-template.md`](../assets/skill-template.md).

| Part | Holds |
| --- | --- |
| `description` | What the skill does, then when to use it, in the third person. An agent loads the skill by this text alone, so name the words and files a request would contain. At most 1,024 characters. A skill that only shapes the work the user asked for loads by itself. One that starts something bigger, such as hours of work, [waits to be called](https://code.claude.com/docs/en/skills#control-who-invokes-a-skill): "Use only when the user names this skill." |
| `metadata.version` | Raise the first number when users must change something, the second for a new ability, the third for the rest |
| **Setup** | Only when someone must install, sign in, or answer something first, per [adding-setup.md](./adding-setup.md). Otherwise left out |
| **Workflow** | The steps of the template that the skill needs. Below them, only limits that hold for every task |
| **Recipes** | One row per task, with every file the task always needs |

### Guides and contracts

Start from [`../assets/guide-template.md`](../assets/guide-template.md). Both use these sections, in this order:

| Section | Holds |
| --- | --- |
| **Overview** | When to use the file, and what comes out of it. A limit comes first in bold: **Read-only.** |
| **Prerequisites** | Files to read or things that must exist, for this file only. Left out when there is nothing |
| **Guidelines** | The content |
| **Examples** | Per [content-contract.md](./content-contract.md) → **Examples**. Left out when there are none |
| **Check** | Tests to run on the result: "A search for `!` finds nothing". Not the rules again |

**Guidelines** takes the form that fits its content. One file can mix them:

| Content | Form |
| --- | --- |
| Rules and preferences | A table: rule, reason. Exceptions in a second table: when, instead |
| Use of a tool that has its own docs | A table: part, official docs, our way. The reader learns the part from the docs, then does it our way. Where they differ, our way wins |
| Work in a fixed order | Numbered steps, `### 1.` to `### N.` |

### Rules of the user's own repo

Extra rules there, such as another field in `SKILL.md`, are added to this structure. When one contradicts it, follow the repo and tell the user.

## Check

- `python3 scripts/check-skill.py <path to the skill>`, run from this skill's folder, reports no errors. Without Python, compare the files with the tables above.
- A new reader can say what to open first for each task.
