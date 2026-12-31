# Delivering Phase

## Overview

Use to deliver **one** phase of a goal, then stop. The agent that runs this has nothing but the files to go by. It chooses the phase, follows the guide for that kind of phase, and leaves the plan ready for the next agent.

## Guidelines

### 1. Choose the phase

Read `goal.md`, and take the first row that fits:

| `goal.md` says | Do |
| --- | --- |
| A phase is `started` | Take it. An earlier agent was cut off in it |
| Otherwise | Take the first `pending` row whose phases under **Depends on** are `done` or `dropped`, and set it to `started`. It breaks [goal-contract.md](./goal-contract.md) → **Size of a phase** → first split it into `pending` rows, each with the **Findings to read** that affect it |

### 2. Look at what is there

Run `git status --short`, `git diff HEAD` and `git log -10 --oneline`.

| Found | Do |
| --- | --- |
| The phase has a file | Finish the file when it isn't complete. An open task whose result is already true → write its missing findings and tick it. Go on with the first task that is left |
| Unsaved changes that fit this phase | Keep what is right, and go on from there |
| Other unsaved changes | They aren't yours. Leave them, and keep them out of every commit. The phase must change the same lines → it is blocked |

### 3. Do the work

Load every installed skill whose description covers part of the work, and those named in `goal.md` or `AGENTS.md`. Then follow one guide:

| Phase | Guide |
| --- | --- |
| Its title starts with "Verify" | [verifying-phase.md](./verifying-phase.md) |
| Any other | [building-phase.md](./building-phase.md) |

Both write a phase file, from [`../assets/phase.md`](../assets/phase.md) to `phases/<phase>.md`:

| Part | Holds |
| --- | --- |
| **Sources** | Every source from the goal that this phase needs, word for word |
| Result | What is true when the task is done: "A member cancels a booking", not "the cancel button" |
| Files | The main ones the task touches. Left out when it changes none |
| Limit | Only what the outcome, the sources and the skills don't say: something to reuse, avoid or leave out. Otherwise left out |
| **Findings** | What a later phase would get wrong without it: a changed decision, a wrong assumption, a new dependency, work put off. In full, with the names of files and terms, so that a search finds it. Nothing → left out. A lasting rule goes in the project's specs, and the finding names the place |

In both:

| When | Do |
| --- | --- |
| Something works | Commit it: only your own changes, on the current branch, in the repository's style. Never push unless the user asked |
| A task is finished | Write its findings, then tick it |
| Only the user can decide, judge or give something | Write it under **Open questions** in `goal.md`, set the phase to `blocked`, leave the unfinished work uncommitted, and stop |
| Little room is left in this chat | Stop after a finished task. The next agent continues the phase |

### 4. Adjust the plan

Compare what you found with the `pending` rows:

| Found | Do |
| --- | --- |
| It matters to a later phase | Name it in that row's **Findings to read** |
| Part of the goal that no phase brings | Add a phase |
| A phase is too big, in the wrong place, or rests on a wrong assumption | Split, move or rewrite it |
| A phase isn't needed any more | Set it to `dropped`, with the reason |
| Work that no later verify phase covers | Add one, or widen one, per [goal-contract.md](./goal-contract.md) → **Verify phases** |
| Work outside the goal, or something nobody decided | Write it under **Open questions** |

### 5. Stop

Set the phase to `done`, and stop, also when other phases are left.

## Check

- Every task is ticked, and `git status` shows none of your changes left over.
- An agent that reads only the files knows everything you know that matters later.
