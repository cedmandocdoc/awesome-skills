---
doc_type: design-root-index
generated_by: building-design
author: 54c9a59c-eb33-4860-bff1-a7fc6ae7abea
---

# Design

How the product looks and speaks. What it does is decided elsewhere. To see it: `npm install` once in this folder, then `npm run dev`.

| File | Holds |
| --- | --- |
| `design.md` | What holds everywhere: every value, and the wording rules |
| `components/` | The pieces the screens are made of. A `.design.ts` says when to use each look |
| `screens/<app>/` | Every screen that is drawn, with its views |
| `flows.ts` | How people get from screen to screen |
| `drafts/` | Ideas nobody has chosen yet. Build nothing from them |

## Building a screen

1. Read `design.md` and `system/base.css`. In the CSS, `colors.primary` is `var(--color-primary)`, `spacing.gutter` is `var(--spacing-gutter)`, and a text style is a class of the same name.
2. Read the screen's `.tsx`, `.css` and `.design.ts`, then the components it uses.

- Copy the look and the words exactly. The code is a drawing: build it the way your app is built.
- What comes from `sample.ts` is invented, except the facts at its top.
- `data-goto` names the screen and view that a control opens.
