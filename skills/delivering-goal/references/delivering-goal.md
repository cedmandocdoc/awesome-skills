# Delivering Goal

## Overview

Use to deliver a goal until it is done, or to continue one. The main chat runs this loop. It builds and verifies nothing itself; `goal.md` tells it what comes next.

## Guidelines

### 1. Open the goal

1. Find it per [goal-contract.md](./goal-contract.md) → **Find the goal**. None yet → [planning-goal.md](./planning-goal.md) first.
2. It belongs to another project → tell the user which folder to open, and stop. Agents get the skills and rules of the folder they start in.
3. A phase has started, and `git merge-base --is-ancestor <branch in goal.md> HEAD` fails → this copy of the project lacks earlier work. Ask where to go on.
4. Write the current branch in `goal.md`.
5. The user asks to verify the goal, and no verify phase is `pending` → add one for what they name, or for the whole goal.

### 2. Loop

Read `goal.md`, take the first row that fits, and repeat:

| `goal.md` says | Do |
| --- | --- |
| A question is under **Open questions** | Ask the user, with a recommendation. Write the answer where agents read it: the task's **Limit**, **Goal**, **Not included**, **Verification**, or a new phase. Then remove the question, and set a `blocked` phase back to `started` |
| A phase is `started` or `pending` | Launch an agent |
| Every phase is `done` or `dropped` | Go to step 3 |

One agent at a time, a general one that starts without this chat:

```text
Deliver one phase of a goal, then stop.
Read <skill folder>/references/goal-contract.md, then follow <skill folder>/references/delivering-phase.md.
Goal: <path of goal.md>
Repository: <path>. Change files only here and in the goal's folder.
You can't ask the user. Reply with one line: the goal, what is done, and what is open.
```

- What the agent replies decides nothing. An agent that was cut off left its phase `started`, so the loop launches a new one for it.
- Usage limit still active → stop, and say when to continue.
- Two launches in a row with no new commit and no change in the goal's folder → stop, and tell the user what you see.
- The user asked for one phase, or a number of them → stop after those.
- The tool has no subagents → follow [delivering-phase.md](./delivering-phase.md) in this chat. A verify phase comes next → ask the user to open a new chat with `/delivering-goal continue goal <number>`, because this chat built the work.

### 3. Report

- What works now that didn't before
- What was verified, what was found, and what wasn't verified. **Verification** is `None` → say that nothing was verified
- Phases added, rewritten or dropped since the start of this run, and why
- What is still open, and what is needed from the user
- Not complete → `/delivering-goal continue goal <number>`

## Check

- The goal is called complete only when every phase is `done` or `dropped`.
- The report names every difference between the phases at the start and at the end of the run.
