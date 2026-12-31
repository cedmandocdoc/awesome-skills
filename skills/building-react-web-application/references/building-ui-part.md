# Building UI Part

## Overview

Use when a part in `src/ui/` or a design value is added or changed. A part that any feature can use comes out.

## Guidelines

In each row, learn the part from the official docs, then do it our way. Where they differ, our way wins.

| Part | Official docs | Our way |
| --- | --- | --- |
| Finding it | [Base UI's list](https://base-ui.com/llms.txt), [WAI-ARIA patterns](https://www.w3.org/WAI/ARIA/apg/patterns/) | Look in `src/ui/`, then in Base UI. When neither has it, build it from its WAI-ARIA pattern |
| Base UI | The part's page | Wrap it once in `src/ui/`. Features import the wrapper, never Base UI |
| Files | | One file per part, `src/ui/Button.tsx`. A part with several files gets a folder, `src/ui/Toast/` |
| Variants | [cva](https://cva.style/getting-started/variants) | A prop names a state or a role, `tone="danger"`, never a look, `color="red"` |
| Design values | [Theme variables](https://tailwindcss.com/docs/theme), [dark mode](https://tailwindcss.com/docs/dark-mode) | All in `src/theme.css`, with the names and exact values of the design |
| Class merger | [Style conflicts](https://cva.style/getting-started/installation) | `cn` in `src/libs/cn.ts` knows each of our own text sizes, radii and shadows. Otherwise it takes `text-label` for a color, and `text-label text-primary` loses its size without a warning |
| Icons | [Lucide](https://lucide.dev/guide/react) | Import them by name from `lucide-react`, with no wrapper |

## Check

- The part imports nothing from `src/features/`, `src/common/` or `src/api/`, and has no feature's words in it.
- `cn("text-label text-primary")` returns both classes, with each of our own text sizes in place of `text-label`.
