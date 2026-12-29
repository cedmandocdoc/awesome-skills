# Adding Setup

## Overview

Use when someone must install, sign in, or answer something before a skill can work. A **Setup** table in `SKILL.md` comes out.

## Guidelines

### The table

One row per thing, in the order they are needed.

| Column | Holds |
| --- | --- |
| Item | Its name |
| Kind | Who acts, from **Kinds** |
| Required | `required` or `optional` |
| When | The tasks that need it, or `All` |
| Done when | A check with a clear yes or no: a command works, a file exists |
| How | The command, the question, or the step |

### Kinds

| Kind | Who acts | Example |
| --- | --- | --- |
| `user` | The user, because the agent can't | Install a program, sign in, install another skill this one can't work without |
| `ask` | The agent asks once and records the answer | The folder for the invoices |
| `auto` | The agent, from what it finds | Create the folder when it is missing |
| `static` | The agent, always in the same form | Copy a template that later tasks read |

- Record an `ask` answer in a file the skill reads next time, and name that file in How.
- A skill that keeps files puts them in one folder with an `index.md`, so that the next run finds them.
- When work done without the skill must still follow it, add an `auto` row that writes one line into the instructions the user's agent always reads, such as `AGENTS.md`: "`<folder>` follows <skill-name>; load it before changing files there."

### In SKILL.md

Keep the **Setup** section and step of [`../assets/skill-template.md`](../assets/skill-template.md) word for word, and make the first recipe "Set up".

## Check

- Every row can be checked without asking the user again.
- A second run of the setup changes nothing.
