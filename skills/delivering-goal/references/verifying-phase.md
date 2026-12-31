# Verifying Phase

## Overview

**Fixes nothing.** Use in step 3 of [delivering-phase.md](./delivering-phase.md), for a phase that finds out whether finished work does what the goal says. Its faults become new phases.

## Guidelines

### 1. Write the tasks

Read **Goal**, **Not included**, **Verification** and the sources. Don't open another phase file yet: those tell what the builders believed.

Then write the phase file. Each task is one thing that must be true. The last verify phase of a goal covers the whole goal; for parts that others verified, it only looks at whether they work together.

### 2. Learn how to run it

Now read the project's own instructions, and the findings of the phases this one covers.

### 3. Try each task

You choose how to find out: use the result as a person would, run it, read it, compare it. Tests that the builders wrote aren't enough alone. Expect to find faults.

Write behind the task what you did and saw.

### 4. Pass on the faults

| Fault | Do |
| --- | --- |
| New | Write under **Findings** what you did, what you expected and what happened. Add, as the next rows in `goal.md`, a phase `Fix: <fault>` that names the finding, and a verify phase that covers it |
| A `Fix:` phase for it is already `done` | Write it under **Open questions** |

## Check

- Every ticked task says what you did and saw in this phase.
- Every fault has a row in `goal.md`, or a question.
- Nothing that was built has changed.
