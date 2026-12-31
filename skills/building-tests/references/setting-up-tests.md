# Setting Up Tests

## Overview

Use when a project has no `e2e/` folder, or when the folder doesn't know an app yet. A folder comes out in which one command starts everything and runs the tests.

## Guidelines

### 1. Learn the apps

Find out for each app how it starts, its address or app ID, how it reaches the backend on this computer, and how people sign in. Ask only for what the project doesn't tell.

### 2. Make the folder

`e2e/` stands at the top of the repository and is its own package. Group it by what people get done, not by app:

```text
e2e/
  playwright.config.ts
  booking/
    book-and-approve.spec.ts   — one path
    customer-books.yaml        — one phone step of that path
  support/
    data.ts                    — makes a shop, a customer, a booking
    signIn.ts                  — opens a browser that is signed in
    sign-in.yaml               — signs in on the phone
    phone.ts                   — runs a phone step
```

### 3. Prepare what every run needs

In each row, learn the part from the official docs, then do it our way.

| Part | Official docs | Our way |
| --- | --- | --- |
| Backend | [Global setup](https://playwright.dev/docs/test-global-setup-teardown) | Start it, and apply new migrations. Stop when its address isn't on this computer. Never reset the database, because the user may be working in it |
| Web apps | [Web server](https://playwright.dev/docs/test-webserver) | One entry per app. Use the one that already runs |
| Phone app | [React Native](https://reactnative.dev/docs/testing-overview#end-to-end-tests) | A release build that uses the backend on this computer, installed on every phone |
| Phone steps | [Maestro](https://docs.maestro.dev/maestro-cli/maestro-cli-commands-and-options) | Copy [`../assets/phone.ts`](../assets/phone.ts). `PHONES` holds the device IDs, separated by commas. When it is set, a test's `timeout` is 5 minutes, because a phone that has just started is slow |
| Tests at the same time | [Parallelism](https://playwright.dev/docs/test-parallel) | `fullyParallel`. When `PHONES` is set, `workers` is the number of phones |
| Pull requests | [CI](https://playwright.dev/docs/ci-intro) | Every test without the tag `@phone` runs. The user runs the `@phone` tests before a release |

## Check

- With the backend and the web apps stopped, one command starts them, and a first test passes.
- A second run right after it passes too.
