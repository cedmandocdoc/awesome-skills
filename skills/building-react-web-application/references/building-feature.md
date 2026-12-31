# Building Feature

## Overview

Use when a page, a read, a save, a form, or a message about an error is added or changed. Files in `src/routes/`, `src/features/`, and `src/api/` come out.

## Guidelines

In each row, learn the part from the official docs, then do it our way. Where they differ, our way wins.

### Pages

| Part | Official docs | Our way |
| --- | --- | --- |
| Address | [File names](https://tanstack.com/router/latest/docs/routing/file-naming-conventions.md), [search values](https://tanstack.com/router/latest/docs/guide/search-params.md) | The route file holds only the address, its values, the guard, and the start of the reads. File names are flat: `_authenticated.orders.$orderId.tsx` |
| Page | [`getRouteApi`](https://tanstack.com/router/latest/docs/guide/code-splitting.md) | It sits in its feature, `src/features/orders/OrdersPage.tsx`, and reads the address with `getRouteApi` |
| First reads | [External data loading](https://tanstack.com/router/latest/docs/guide/external-data-loading.md) | The route imports Query's client and starts the reads, but doesn't wait for them. The page uses `useQuery`, not `useSuspenseQuery`. Waiting holds back the whole page, and never ends for someone who is offline |
| Guarded pages | [Authenticated routes](https://tanstack.com/router/latest/docs/guide/authenticated-routes.md), [roles](https://tanstack.com/router/latest/docs/how-to/setup-rbac.md) | The check sits in the layout route, `_authenticated.tsx`, never in a page. It asks `src/common/auth/` |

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

### Errors and notices

| Part | Official docs | Our way |
| --- | --- | --- |
| Reporting | [Error handling in Router](https://tanstack.com/router/latest/docs/guide/data-loading.md#handling-errors) | Only `reportError(error)` in `src/common/errors/reportError.ts` sends errors to a service |
| Short notices | [Base UI's toast](https://base-ui.com/react/components/toast.md) | Only `notify()` in `src/ui/Toast/notify.ts` shows one |

## Check

- A page's route file has no markup, and its `loader` has no `await`.
- A search for `@base-ui/react`, `useForm(` and `queryKey:` finds nothing in the feature's pages and `components/`.
- With data on the screen, make the next read fail: the data stays.
