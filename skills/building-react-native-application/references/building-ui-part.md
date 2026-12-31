# Building UI Part

## Overview

Use when a part in `src/ui/` or a design value is added or changed. A part that any feature can use comes out.

## Guidelines

In each row, learn the part from the official docs, then do it our way. Where they differ, our way wins.

| Part | Official docs | Our way |
| --- | --- | --- |
| Finding it | [The list of `@rn-primitives`](https://rnprimitives.com), [WAI-ARIA patterns](https://www.w3.org/WAI/ARIA/apg/patterns/) | Look in `src/ui/`, then in `@rn-primitives`. When neither has it, build it from React Native's own parts and its WAI-ARIA pattern |
| `@rn-primitives` | The part's page | Wrap it once in `src/ui/`. Features import the wrapper, never the library |
| Files | | One file per part, `src/ui/Button.tsx`. A part with several files gets a folder, `src/ui/Toast/` |
| Variants | [cva](https://cva.style/getting-started/variants) | A prop names a state or a role, `tone="danger"`, never a look, `color="red"` |
| Design values | [Dark mode](https://www.nativewind.dev/docs/core-concepts/dark-mode), [navigation themes](https://reactnavigation.org/docs/themes.md) | All in `src/theme.ts`, with the names and exact values of the design. Tailwind, `cn` and the navigation theme read that one file |
| Class merger | [Style conflicts](https://cva.style/getting-started/installation) | `cn` in `src/libs/cn.ts` knows each of our own text sizes, radii and shadows. Otherwise it takes `text-label` for a color, and `text-label text-primary` loses its size without a warning |
| Text | | Every text is the `Text` part. On a phone, text doesn't take its color, size or font from the part around it |
| Icons | [NativeWind's guide for other libraries](https://www.nativewind.dev/docs/guides/third-party-components) | Through the `Icon` part, which gives a Lucide icon its size and color from classes |
| Keyboard | [Keyboard controller](https://kirillzyusko.github.io/react-native-keyboard-controller/llms.txt) | A screen with inputs is a `ScreenScroll`, built on this library. React Native's `KeyboardAvoidingView` isn't used |

## Check

- The part imports nothing from `src/features/`, `src/common/` or `src/api/`, and has no feature's words in it.
- `cn("text-label text-primary")` returns both classes, with each of our own text sizes in place of `text-label`.
- In `src/features/`, no `Text` comes from `react-native`, and every icon from `lucide-react-native` is handed to `Icon`.
