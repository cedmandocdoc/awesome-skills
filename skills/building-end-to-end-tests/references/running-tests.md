# Running Tests

## Overview

Use to run the tests, and to find out why one fails. A result comes out that the user can trust.

## Guidelines

### 1. Run

Run the tests of the changed path first, then all of them. For `@phone` tests, start the emulators once and leave them on: the first run after a start is slow.

### 2. Find the cause

Look at the step that failed. For a step on the web, find the cause the way Playwright's own skill, `playwright-cli`, explains under healing. For a step on a phone, read Maestro's output in the report. Then act by this table, not by the skill's:

| Cause | Do |
| --- | --- |
| The app does something wrong | Fix the app when that is part of the task. Otherwise tell the user |
| The app changed on purpose | Change the test, after the user confirms the new result |
| The test is wrong | Fix the test |
| It fails only sometimes | Find what it waits for or shares with another test. When you can't, [take it out of the run](https://martinfowler.com/articles/nonDeterminism.html) and tell the user, because people stop trusting the others |

Never skip a test, or make it check less, to get it to pass.

When the mistake was in one function or one database rule, add a small test there too. It finds the mistake faster.

## Check

- The report to the user names what ran, what didn't run, and why.
