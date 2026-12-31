# Web App Contract

## Overview

The stack, folders, names, and sharing rules that hold for every task.

## Guidelines

### Stack

| Job | Library | Its docs |
| --- | --- | --- |
| Build, language | Vite, TypeScript, React with React Compiler | https://vite.dev/llms.txt, https://react.dev/llms.txt |
| Addresses | TanStack Router, routes as files | `npx @tanstack/intent@latest list`, then `npx @tanstack/intent@latest load <id>` |
| Data from a server | TanStack Query | https://tanstack.com/query/latest/docs/framework/react/overview.md |
| Forms | TanStack Form | https://tanstack.com/form/latest/docs/framework/react/quick-start.md |
| Checking values | Zod | https://zod.dev/llms.txt |
| UI parts | Base UI | https://base-ui.com/llms.txt |
| Icons | `lucide-react` | https://lucide.dev/guide/react |
| Styling | Tailwind CSS 4, `class-variance-authority`, `tailwind-merge` | https://tailwindcss.com/docs, https://cva.style/llms.txt |
| Other shared state | Zustand | https://zustand.docs.pmnd.rs/llms.txt |

- Learn how a library works from its docs, then do it our way. Where they differ, our way wins.
- A library that does the same job as one above, or a requirement that contradicts a rule here, is a conflict. Tell the user and wait for the decision.

### Folders

| Folder | Holds | May import |
| --- | --- | --- |
| `src/routes/` | One file per address | features, common, ui |
| `src/features/<feature>/` | One area of the product | common, ui, api, libs |
| `src/common/<name>/` | What more than one feature needs, and app-wide setup | common, ui, api, libs |
| `src/ui/` | Parts that know nothing about the product | ui, libs |
| `src/api/<backend>/` | One client for one backend, its calls, schemas, and generated types | its own folder, libs |
| `src/libs/` | Library setup and plain helpers | libs |

`main.tsx` and `router.ts` sit in `src/` and may import everything.

Create each file only when it is needed. This is an outline, not a set of files to copy:

```text
src/features/orders/
  OrdersPage.tsx
  queries.ts        — reads
  mutations.ts      — saves
  schemas.ts        — schemas of its forms
  store.ts          — shared state, when Zustand is needed
  orderTotal.ts     — a calculation or a decision
  components/       — parts only this feature uses
```

- Features never import each other. Two features meet on the page that shows both, and what a second feature needs moves to `src/common/<name>/`.
- Files at the top of a feature or a `common/` folder are open to others. Files in its subfolders are private to it.
- Import the file itself, `@/features/orders/queries`. An `index.ts` that re-exports others [slows Vite down](https://vite.dev/guide/performance#avoid-barrel-files).
- A calculation or a decision about the product is a plain function in its own file. The component calls it.

### Fixed places

| What | Place |
| --- | --- |
| Settings, checked with Zod. Other files read `env`, never `import.meta.env` | `src/libs/env.ts` |
| Settings of the released app | Where it is built for release, such as the deploy workflow. Add every new name there too, or the released app stops at the start |
| Dates, numbers and money as text | `src/libs/format.ts` |
| The one error type | `src/libs/ApiError.ts` |
| The class merger | `src/libs/cn.ts` |
| Query's client | `src/common/query/client.ts` |
| The session, and `can.ts`, which answers "may this person do this?" | `src/common/auth/` |
| Menus and headers | `src/common/navigation/` |
| `reportError.ts`, and the pages for a crash and an unknown address | `src/common/errors/` |
| Design values | `src/theme.css` |

`can` only hides things. The server must refuse.

### Names

| What | Name |
| --- | --- |
| A read | `ordersOptions`, as in [Query's docs](https://tanstack.com/query/latest/docs/framework/react/guides/query-options.md) |
| The call that reads | `fetchOrders` |
| The call that saves | `cancelOrder` |
| The hook that saves | `useCancelOrder`, as [Query's maintainer does](https://tkdodo.eu/blog/mastering-mutations-in-react-query) |
| A schema and its type | `OrderSchema`, `Order` |
| Any other hook | Its purpose, `useOnlineStatus`, never when it runs, `useMount`, as [React advises](https://react.dev/learn/reusing-logic-with-custom-hooks.md) |
| A file | What it exports: `OrdersPage.tsx`, `orderTotal.ts`. Files that hold several things keep the names in the outline above |
| A folder in `features/`, `common/`, `api/` | Lowercase with hyphens: `order-history` |

Use [named exports](https://google.github.io/styleguide/tsguide.html#exports) only, except where a tool needs a default one.

### Sharing code

Before writing a part, a hook or a function, search `src/ui/`, `src/common/`, `src/libs/` and the feature for one that does the job.

- Keep code with its first user until a second real use. A possible one doesn't count, because [a wrong shared part costs more than a copy](https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction).
- Share from the first use only a wrapper around a library, an accessibility pattern, and formatting.
- Two uses are the same only when one change should reach both.
- A shared part owns the logic. The look and the words come from the caller, as `children`, slots or variants.
- When a new use needs a condition just for itself, copy the code back to its callers.

### Where state lives

Take the first row that fits.

| State | Place |
| --- | --- |
| Data from a server | Query, never copied elsewhere |
| Values of a form | Form |
| Used by one component | `useState` |
| Should survive a refresh or be shared as a link: filters, sorting, page, open tab | The address. Never private values, because addresses end up in history and logs |
| Anything else several parts need | A Zustand store |

## Check

- `lint` and `build` pass.
- Each new file is in the outline, in **Fixed places**, or named after what it exports.
- For each new part, hook or function, you can name the search that found no existing one.
