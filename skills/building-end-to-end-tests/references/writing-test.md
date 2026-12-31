# Writing Test

## Overview

Use when a path needs a test, or when a feature changes a path that has one. One test per path comes out, agreed with the user.

## Prerequisites

Playwright's own skill, `playwright-cli`, is the base: its part about test generation explains how to write a test from the running app. For a step on a phone, the base is [Maestro's documentation](https://docs.maestro.dev/maestro-flows/flow-control-and-logic/flow-control-and-logic-overview).

## Guidelines

### Where we differ from Playwright's skill

Our way wins.

| Part | It says | Our way |
| --- | --- | --- |
| What must be true | The running app is the source of truth. Change the plan to match it | It comes from the project's sources or the user. Otherwise a mistake in the app becomes the expected result |
| What to test | Edge cases, checks of a form, and errors too | Only the paths of step 1 |
| The plan | A file in `specs/` | A list that the user agrees to in the chat |
| Where a test starts | A seed test that all tests share | `support/data.ts` and `support/signIn.ts`, called by the test itself. Pause in that test to explore the app |

### 1. Choose the paths

Test a path when people can't use the product without it, or when its failure loses money or data. [Keep these tests to a minimum](https://martinfowler.com/articles/practical-test-pyramid.html): they are slow, and cost work with every change.

A new feature first changes an existing test. It gets its own test only when it adds a path like the ones above.

### 2. Find out what must be true

Take it from whatever the project has: a specification, a ticket, a README, the user's words. Take only the way there, such as the name of a button, from the running app.

Show the user each path as its steps, the app and the person of each step, and the result at the end. Write after the user agrees.

### 3. Write it

| Rule | Reason |
| --- | --- |
| One path is one test, through every app it needs. Each step is a [`test.step`](https://playwright.dev/docs/api/class-test#test-step) | The report names the step that broke |
| Cross to another app only when the path does | A step on a phone is many times slower than one on the web |
| Do each step in the app where the person does it, never through the backend | A wrong value that one app sends to the other shows only this way |
| Make what must exist before the path through the backend, with `support/data.ts` | It is faster, and isn't what the test is about |
| Each test makes its own shop, team or customer, not only its own record | Tests run at the same time on one database |
| A test that changes something everyone shares, such as a global setting, [runs last, in its own project with one worker](https://playwright.dev/docs/test-projects#dependencies) | It would disturb the others |
| One test signs in through the screen. The others start [signed in](https://playwright.dev/docs/auth). On a phone, every test signs in with `support/sign-in.yaml` | Signing in is tested once |
| On a phone too, find things by the words people see. Use a test ID only for an icon, or for text that is translated | [Maestro](https://docs.maestro.dev/maestro-flows/flow-control-and-logic/how-to-use-selectors) advises it |
| Check the result where it matters: in the other person's app, or after loading the page again | "Saved" on the screen doesn't prove that it was saved |
| Fake only services from outside, such as payments | A fake of our own code hides its faults |
| A test with a phone step has the [tag](https://playwright.dev/docs/test-annotations#tag-tests) `@phone` | It can't run on pull requests |

## Check

- The test passes twice in a row, and together with all the others.
- Break the path in the app on purpose: the test fails at that step. Then put it back.
