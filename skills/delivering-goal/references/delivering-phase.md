# Delivering Phase

## Overview

Use to build one phase, from the plan to the last commit. A building agent runs this, with nothing but the files to go by.

## Guidelines

### 1. Look for unfinished work

Read `goal.md`, then `git status --short`, `git diff HEAD` and `git log -10 --oneline`. An earlier agent may have been cut off at any point.

A phase is `started` → do step 3 for it, finish its phase file when it isn't complete, then look at its first open task:

| Found | Do |
| --- | --- |
| A commit for it | Run its check, write missing findings, tick it, go to the next task |
| Unsaved changes that fit its result | Keep what is right, and finish the task from there |
| Other unsaved changes | They aren't yours. Leave them, and keep them out of every commit. The task must change the same lines → it is blocked |
| Nothing | Start it |
| No open task is left | Go to step 6 |

No phase is `started` → go to step 2.

### 2. Choose the phase

1. Take the first `pending` row whose phases under **Depends on** are `done` or `dropped`.
2. It breaks [goal-contract.md](./goal-contract.md) → **Size of a phase** → split it into `pending` rows, and take the first. Each keeps the **Findings to read** that affect it.
3. Set it to `started`.

### 3. Prepare

1. **Skills:** load every installed skill whose description covers part of the work, and those named in `goal.md` or `AGENTS.md`. Follow each skill's own steps.
2. **Findings:** read those named in **Findings to read**, all of the phases it depends on, and any other in `phases/` that mentions the files or terms of this phase.
3. **Code:** look once around the area this phase touches, and read the specs its sources point to.

### 4. Write the phase file

Copy [`../assets/phase.md`](../assets/phase.md) to `phases/<phase>.md`, before any code. A task is as big as one commit:

| Part | Rule |
| --- | --- |
| Result | What is true when it is done, so that it can be checked |
| Files | The main ones it touches |
| Check | A committed test. A step by hand only where no test can show it |
| Limit | Only what the outcome, the sources and the skills don't say: something to reuse, avoid or leave out. Otherwise left out |

Together the checks prove the outcome of the phase. **Sources** repeats every source from the goal that this phase needs, word for word.

### 5. Build each task, in order

1. **Build** it. The specs win over assumptions.
2. **Check** it: its own check, plus types and lint of what it touched. Fails → fix it.
3. **Findings:** write what a later phase would get wrong without it: a changed decision, a wrong assumption, a new dependency, work put off. In full, with the names of files and terms, so that a search finds it. Nothing → write nothing. A lasting rule goes in the project's specs, and the finding names the place.
4. **Commit** only this task's changes, on the current branch, with the task's title in the repository's style. Never push unless the user asked. Then tick the task.

Something only the user can decide → write it under **Open questions** in `goal.md`, set the phase to `blocked`, leave the unfinished work uncommitted, and stop.

Little room left in this chat → stop after a commit. The next agent goes on with the first open task.

### 6. Adjust the plan

Compare what you found with the `pending` rows:

| Found | Do |
| --- | --- |
| It matters to a later phase | Name it in that row's **Findings to read** |
| Work that no phase covers, or a line of **Verification** that no phase brings | Add a phase |
| A phase is too big, in the wrong place, or rests on a wrong assumption | Split, move or rewrite it |
| A phase isn't needed any more | Set it to `dropped`, with the reason |
| Work outside the goal, or something nobody decided | Write it under **Open questions** |

Then set this phase to `done`.

## Check

- Each ticked task has its own commit, and `git status` shows none of your changes left over.
- The project builds, and its checks pass.
- An agent that reads only the files knows everything you know that matters later.
