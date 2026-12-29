# Trying Skill

## Overview

Use to see whether a skill changes what an agent does. A comparison of agents with and without the skill comes out.

## Prerequisites

A way to start a fresh agent that hasn't seen this chat. Without one, tell the user and stop.

## Guidelines

### 1. Agree on the tasks

Choose two or three small, usual requests, in a user's words. Tell the user how many agents will run, and wait for a yes.

### 2. Run

Start one agent with the skill and one without it for each task, each in its own empty folder. Give both the same request, and don't tell them what you look for.

### 3. Compare

| Seen | Likely meaning |
| --- | --- |
| Both got it right | The rule may not be needed |
| Only the agent with the skill got it right | The rule works |
| Both got it wrong | The rule is unclear, or wasn't opened |
| The agent guessed, or opened a file it didn't need | The structure is unclear there |

### 4. Show

Report the comparison and propose changes. A few runs are a hint, not proof.

## Check

- The try-out folders are removed.
