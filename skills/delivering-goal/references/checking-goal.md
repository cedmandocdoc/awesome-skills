# Checking Goal

## Overview

**Changes no code.** Use when every phase is done, to find out whether the goal really is. An agent that built none of it runs this, because agents judge [their own work too kindly](https://www.anthropic.com/engineering/harness-design-long-running-apps).

## Guidelines

Expect to find faults. "It looks finished" and "the tests pass" are not proof.

### 1. Read

`goal.md` and its sources. Clear the ticks under **Verification** that the user didn't confirm, so that all of it is checked again. Don't read the phase files; they tell what the builders believed.

### 2. Try it

Start the app and use it as a person would: in the browser, on the device or simulator, or from the command line. Without a screen, call it the way its users do.

For each line of **Verification**:

| Result | Do |
| --- | --- |
| You saw it work in this run | Tick it, and add the proof: what you did, and what you saw |
| It fails, or works only in part | Leave it open. Add a `pending` phase `Fix: <the line>`, with what you did, what you expected and what happened |
| It fails, and a phase `Fix: <the line>` is already `done` | Write it under **Open questions** instead |
| You can't try it: a missing account, device or key | Write under **Open questions** what the user must try, or give |

### 3. Look for what is missing

Compare the result with **Goal**, **Not included** and the sources, beyond the list. Look for parts that are only made to look finished: fixed sample data, buttons that do nothing, tests that were switched off. A fault → a `Fix:` phase, as above.

A fault doesn't get smaller because it is hard to fix. Write it down as you saw it.

A `Fix:` phase was added → clear your ticks again, because everything is checked once more after the fix.

## Check

- Every tick has proof from this run, or was confirmed by the user.
- No line is ticked while a `Fix:` phase is `pending`, except those the user confirmed.
- `git status` is the same as before you started.
