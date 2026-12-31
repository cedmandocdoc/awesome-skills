# Building Feature

## Overview

Use when a screen, a link, a read, a save, a form, or a message about an error is added or changed. Files in `src/routes/`, `src/features/`, and `src/api/` come out.

## Guidelines

In each row, learn the part from the official docs, then do it our way. Where they differ, our way wins.

### Screens

The skill `react-navigation` is the base. Read the file that its table names for the task. Where we differ, our way wins:

| Part | It says | Our way |
| --- | --- | --- |
| Writing a navigator | Static or dynamic, as the app does | Always [static](https://reactnavigation.org/docs/static-configuration.md), one navigator per file in `src/routes/`: `RootStack.tsx`, `MainTabs.tsx`. It holds only screens, options and links, and reads no data |
| Tabs | The phone's own tab bar | `createBottomTabNavigator`, drawn in code. The phone's own is [still imported from `unstable`](https://reactnavigation.org/docs/native-bottom-tab-navigator.md), and can't show our `Icon` |

It doesn't cover these:

| Part | Official docs | Our way |
| --- | --- | --- |
| Values from a link | [Configuring links](https://reactnavigation.org/docs/configuring-links.md) | The screen checks its params with a Zod schema from the feature's `schemas.ts`, because a link can carry anything |
| Guarded screens | [Authentication flows](https://reactnavigation.org/docs/auth-flow.md) | A group with an `if` that asks `src/common/auth/`, also for screens of one role. Never a check in the screen |
| A screen that crashes | [`screenLayout`](https://reactnavigation.org/docs/navigator.md) | Every navigator has `screenLayout: ScreenBoundary`, from `src/common/errors/`. Without it, one broken screen takes down the whole app |

### Data

| Part | Official docs | Our way |
| --- | --- | --- |
| Calls to a backend | The backend's | `src/api/<backend>/client.ts` is the one client, also around the backend's own SDK. One file per subject, `orders.ts`, holds its calls and schemas. Every answer is checked with Zod |
| Failed calls | | Each one becomes an `ApiError` with a `code`. Tell errors apart by `code`, never by status or message, because one status covers several causes. `network` and `invalid_answer` are our own codes |
| Reads | [Query options](https://tanstack.com/query/latest/docs/framework/react/guides/query-options.md) | One function per read in `queries.ts`, with its key and filters. No separate file for keys |
| Saves | [Refresh after a save](https://tanstack.com/query/latest/docs/framework/react/guides/invalidations-from-mutations.md) | One hook per save in `mutations.ts`. The hook itself refreshes the reads it changed, and waits for them |
| Showing a read | [Status checks](https://tkdodo.eu/blog/status-checks-in-react-query) | Check for data first, then for the error. A failed refresh must not hide what is already there |

### Forms

| Part | Official docs | Our way |
| --- | --- | --- |
| Form hook | [Form composition](https://tanstack.com/form/latest/docs/framework/react/guides/form-composition.md) | One for the whole app, `useAppForm` in `src/ui/Form/`, with its fields and submit button. Features build every form with it. A new kind of field is added there |
| When | | The form sends more than one value, or checks a value first. A single switch or button saves directly |
| When errors appear | [`revalidateLogic`](https://tanstack.com/form/latest/docs/framework/react/guides/dynamic-validation.md) | On sending, then they clear while the person corrects them |
| Keyboard | | The screen puts the form in `ScreenScroll` from `src/ui/` |

### Errors and notices

| Part | Official docs | Our way |
| --- | --- | --- |
| Reporting | | Only `reportError(error)` in `src/common/errors/reportError.ts` sends errors to a service. `ScreenBoundary` calls it too |
| Short notices | [The toast of `@rn-primitives`](https://rnprimitives.com/toast/) | Only `notify()` in `src/ui/Toast/notify.ts` shows one |

## Check

- A navigator file has no `useQuery`, and every navigator has `screenLayout`.
- A search for `@rn-primitives`, `useForm(` and `queryKey:` finds nothing in the feature's screens and `components/`.
- With data on the screen, make the next read fail: the data stays.
