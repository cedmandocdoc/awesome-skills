# Goal Contract

## Overview

Where goals live, how to find one, and what its files mean. Every agent that works on a goal reads this.

## Guidelines

### Folders

```text
~/.awesome-skills/delivering-goal/
  -Users-you-Developer-web/      — one folder per project, named after its path
    01-mvp/
      goal.md                    — the plan, and the state of every phase
      phases/
        01-schema.md             — one phase: its tasks and its findings
        02-orders.md
```

The project's folder name comes from its repository, so subfolders and worktrees share one:

```bash
dirname "$(git rev-parse --path-format=absolute --git-common-dir)" | tr '/ ' '-'
```

- Goals and phases are named `<next number>-<short-name>`.
- Paths inside these files are relative to the repository, except links between goal files.
- Nothing here is committed or backed up. What must last goes in the project: decisions in its specs, work in its commits.

### Find the goal

| The user | Goal |
| --- | --- |
| Names a goal file, a number or a name (`goal 04`, `mvp`) | That one, in the project's folder |
| Describes something new | None yet. Plan it |
| Says neither | The only one that isn't complete |

No match, or several → show them per [listing-goals.md](./listing-goals.md) and ask. The project has no folder → show the goals of every project. One of them is this project under an old path → rename its folder to the new name.

### goal.md

The only place that holds the state of a phase:

| Status | Means |
| --- | --- |
| `pending` | Not started. The only rows that may be rewritten, split, moved or dropped |
| `started` | An agent is working on it, or was cut off |
| `blocked` | It waits for an answer under **Open questions** |
| `done` | Every task is ticked, and the work is committed |
| `dropped` | No longer needed. The row stays, with the reason in **Outcome** |

- **Outcome** is one sentence, also after a change.
- **Findings to read** names the findings a phase needs, as `<phase> <task numbers>`: `02-orders 3, 5`. A row that was added or changed because of a finding names it here.
- **Verification** says when the work is verified, as the user agreed. Only the user can change it.
- **Open questions** holds everything only the user can answer, each with the phase it concerns. Agents that deliver a phase can't ask; they write the question here and stop.

### Size of a phase

| Rule | Test |
| --- | --- |
| One outcome | It fits in one sentence |
| One area | Its tasks touch the same files or packages, so one look around serves them all |
| Leaves things working | Afterwards the project builds and its checks pass |
| Fits one agent | At most 7 tasks |
| Ends at unknowns | Later work depends on what this phase finds out → end it there |

### Verify phases

Agents judge [their own work too kindly](https://www.anthropic.com/engineering/harness-design-long-running-apps), so verifying is a phase of its own, with a new agent.

- Its title starts with "Verify" and names the part it covers: "Verify booking". **Depends on** names the phases it covers.
- The plan says no more than that. The agent that delivers it decides what to verify and how, within what the user settled under **Verification**.
- Every other phase has a later verify phase that covers it, unless **Verification** is `None`.
- Verify phases can be added, moved, split and widened like any other. One is dropped only when all the work it covers is dropped.

## Check

- Someone who never saw the chat can tell from `goal.md` what is wanted, what isn't, what is done, and what comes next.
- `git status` in the project shows no goal files.
