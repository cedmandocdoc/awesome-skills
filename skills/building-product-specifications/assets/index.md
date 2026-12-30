---
doc_type: docs-root-index
generated_by: building-product-specifications
author: 7f3a9c2e-1b4d-5e8f-a6c3-2d9e8f1b4c5a
---

# Product specifications

A file that isn't there yet hasn't been written.

| File | Holds |
| --- | --- |
| `prd.md` | The product |
| `trd.md` | The system |
| `features/<feature>/` | Each feature |
| `design.md` | How it looks and speaks, with every value |
| `board/` | The screens, drawn. To see them: `npm install` once in that folder, then `npm run dev` |

## Building a screen

A question under **Open questions** that your work needs: build its recommended answer. It has none → ask first.

1. Read the feature's `frd.md` for what the screen does, and `design.md` for how it looks and speaks.
2. Read its drawing in `board/screens/<app>/`: the `.tsx`, the `.css`, and the `.design.ts` with its views. Then the components it uses, and `board/system/base.css`. A component's `.design.ts` says when to use each of its looks, such as a field that is wrong or a button that is sending.

- Copy the look and the words exactly. The code is a drawing: build it the way your app is built.
- What comes from `board/sample.ts` is invented, except the facts at its top.
- `data-goto` names the screen and view that a control opens.
- Where the drawing and the words differ, the words win.
