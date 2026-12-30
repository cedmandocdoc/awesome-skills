# Scaffolding Application

## Overview

Use when an app is created, or when an existing one lacks the stack or the lint rules. An app that builds, with lint rules that are proven to work, comes out. On an existing app, do only the steps whose result is missing.

## Guidelines

### 1. Create

Start from [Expo's own starter](https://docs.expo.dev/more/create-expo.md) with the template `blank-typescript` and the option `--no-agents-md`, because its agent instructions are for a different stack. Keep its TypeScript.

### 2. Add the stack

| Part | Official docs | Our way |
| --- | --- | --- |
| React Compiler | [Expo's guide](https://docs.expo.dev/guides/react-compiler.md) | On. It does the caching, so write no `useMemo`, `useCallback` or `memo` by habit |
| React Navigation | [Getting started](https://reactnavigation.org/docs/getting-started.md) | `src/routes/RootStack.tsx` is the first navigator, `src/routes/Navigation.tsx` makes the component from it |
| Query | [React Native](https://tanstack.com/query/latest/docs/framework/react/react-native.md) | The client is in `src/common/query/client.ts`. The code for the connection and for the app coming back is in `src/common/query/device.ts`, and `App.tsx` imports it |
| NativeWind | [Installation](https://www.nativewind.dev/docs/getting-started/installation) | `tailwind.config.js` reads its colors, sizes and fonts from `src/theme.ts` |
| Imports from `@/` | [TypeScript in Expo](https://docs.expo.dev/guides/typescript.md) | `@/*` is `./src/*`, set in `tsconfig.json` |

Install every other library of the stack with the first code that needs it.

### 3. Add the lint rules

1. Set up [ESLint as Expo does](https://docs.expo.dev/guides/using-eslint.md), then replace its config with [`../assets/eslint.config.js`](../assets/eslint.config.js).
2. Install as dev dependencies: `@tanstack/eslint-plugin-query`, `eslint-plugin-boundaries`, `eslint-plugin-check-file`, `eslint-plugin-unicorn`.
3. Add the scripts `"lint": "eslint . --max-warnings 0"` and `"typecheck": "tsc --noEmit"`. Expo's own `expo lint` checks only some folders and passes on warnings.

The file enforces the folders, the private files, and the types. Change it only when the user agrees.

### 4. Tell later agents

Add this line to the repo's root `AGENTS.md`, and to a root `CLAUDE.md` that doesn't import it. Create `AGENTS.md` when it is missing.

```text
- `<path of the app>` follows building-react-native-application; load it before changing code there.
```

## Check

- `lint`, `typecheck` and `npx expo-doctor` pass, and `npx expo export` builds both platforms. Delete the `dist` folder it writes.
- Plant one mistake at a time and run `lint`: a feature that imports another feature, an import of a private file, and an `any`. Each one is reported. Remove them after.
