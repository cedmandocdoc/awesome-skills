# Planning Goal

## Overview

Use to write a new `goal.md`, or to change the plan of one that exists. The user agrees to it before the work starts.

## Guidelines

### 1. Be sure what is wanted

Two things must be clear from the request or its sources: what is true when the goal is done, and what is not included. Missing → ask, all in one message.

### 2. Look around

What exists already, the project's `AGENTS.md`, its specs in `docs/`, its earlier goals, and the installed skills.

### 3. Write

Copy [`../assets/goal.md`](../assets/goal.md) to `<project folder>/<goal>/goal.md`.

| Part | Rule |
| --- | --- |
| **Goal**, **Not included** | Everything the chat settled, in full. The agents never see the chat |
| **Sources** | Every link, ticket, design and path the user gave, word for word |
| **Skills** | Every installed skill that this goal is expected to need, and what for. Mark the ones that run only when named. A phase also loads any other skill that fits its work |
| **Phases** | The whole goal, as results in the order they are needed, per [goal-contract.md](./goal-contract.md) → **Size of a phase**. Not technical steps, and no tasks: the agent that delivers a phase writes those |
| **Verification** | When to verify, as you recommend it for this goal: only at the end, or also after some phases, so that a long goal isn't built on a mistake. Then add those phases, per [goal-contract.md](./goal-contract.md) → **Verify phases**. The user wants none → `None` |

Changing the plan of an existing goal → only `pending` rows. Finished work that must change becomes a new phase.

### 4. Agree

1. Show the phases, what is not included, **Verification** and **Skills**. The **Setup** row "Access to the goals" isn't done → show its How as well, and say that agents will otherwise stop to ask for permission.
2. Change what the user wants changed, until they agree.
3. Asked only to plan → give the path of `goal.md` and `/delivering-goal continue goal <number>`. Asked to deliver → go on with [delivering-goal.md](./delivering-goal.md).

## Check

- Each promise under **Goal** has a phase that brings it.
- Every other phase has a later verify phase that covers it, or **Verification** is `None`.
- Nothing under **Not included** is part of a phase.
