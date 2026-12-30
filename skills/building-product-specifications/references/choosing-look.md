# Choosing Look

## Overview

Use to write or change `<docs-root>/design.md`: how the product looks and speaks.

## Guidelines

### 1. Read

Read the PRD, the FRD of the screen you will draw, and what the user gave: a brand, an existing app, examples. No spec names the screens yet → write a short FRD first, per [creating-frd.md](./creating-frd.md).

What the user gave decides. For the rest, use a design skill when there is one.

### 2. Let the user choose

People judge [more freely when they see several](https://www.microsoft.com/en-us/research/publication/getting-the-design-right-and-the-right-design-testing-many-is-better-than-one/):

1. Pick the screen that shows best what the product is for.
2. Draw it in two or three looks, as the draft `drafts/look/`, per [board-contract.md](./board-contract.md) → **Drafts**. Keep the values in the CSS of the draft.
3. Look at them in the browser, then tell the user how to open them, and which one you recommend and why. **Wait for the choice.**

The user has a finished look already, wants the look of an existing app, or said to go ahead without them → choose yourself and go on.

### 3. Write design.md

Template: [`../assets/design.md`](../assets/design.md), in Google's [DESIGN.md format](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md). Give every value, and the reason for each choice a builder could doubt.

- Give a name without its kind: `md`, not `rounded-md`. The kind is added.
- Name a spacing after its use, such as `gutter`.
- What a component is for stands with the component, not here.

Delete the draft when the chosen look stands in `design.md`.

### 4. Report

[spec-contract.md](./spec-contract.md) → **Report**, and the look in two sentences. Offer to draw the screens.

## Check

- `npm run check` in the board's folder reports no errors in `design.md`.
- No `<placeholder>` is left.
