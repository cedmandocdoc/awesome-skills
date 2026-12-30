# Scaffolding Application

## Overview

Use when an app is created, or when an existing one lacks the stack or the lint rules. An app that builds, with lint rules that are proven to work, comes out. On an existing app, do only the steps whose result is missing.

## Guidelines

### 1. Create

Start from [Vite's own starter](https://vite.dev/guide/#scaffolding-your-first-vite-project) with the template `react-compiler-ts`. Keep its TypeScript and Oxlint. React Compiler does the caching, so write no `useMemo`, `useCallback` or `memo` by habit.

Remove the sample page.

### 2. Add the stack

| Part | Official docs | Our way |
| --- | --- | --- |
| Router | [Installation with Vite](https://tanstack.com/router/latest/docs/installation/with-vite.md) | `src/router.ts` creates the router |
| Query | [Installation](https://tanstack.com/query/latest/docs/framework/react/installation.md) | The client is in `src/common/query/client.ts` |
| Tailwind CSS | [Using Vite](https://tailwindcss.com/docs/installation/using-vite) | `src/index.css` imports `tailwindcss`, then `./theme.css` |
| Base UI | [Quick start](https://base-ui.com/react/overview/quick-start.md) | |
| Imports from `@/` | [`resolve.tsconfigPaths`](https://vite.dev/config/shared-options.html#resolve-tsconfigpaths) | `@/*` is `./src/*`, set once in `tsconfig.app.json` |

Install every other library of the stack with the first code that needs it.

### 3. Add the lint rules

1. Copy [`../assets/oxlint.config.ts`](../assets/oxlint.config.ts) to the app's root and delete the starter's `.oxlintrc.json`.
2. Install as dev dependencies: `@tanstack/eslint-plugin-query`, `@tanstack/eslint-plugin-router`, `eslint-plugin-boundaries`, `eslint-import-resolver-typescript`, `eslint-plugin-react`.

The file enforces the folders, the private files, and the types. Change it only when the user agrees.

### 4. Tell later agents

Add this line to the repo's root `AGENTS.md`, and to a root `CLAUDE.md` that doesn't import it. Create `AGENTS.md` when it is missing.

```text
- `<path of the app>` follows building-react-web-application; load it before changing code there.
```

## Check

- `lint` and `build` pass.
- Plant one mistake at a time and run `lint`: a feature that imports another feature, an import of a private file, and an `any`. Each one is reported. Without `eslint-import-resolver-typescript`, the first two pass without a warning. Remove them after.
