# Drawing Design

## Overview

Use to make a design or to change one. Drawings that people can open come out, and files an implementer can copy from.

## Guidelines

### 1. Read

Read what the user gave or pointed to, and the parts of the design that the request touches.

### 2. Draw

Put each part in its place, per [design-contract.md](./design-contract.md), in this order:

1. `design.md`, from [`../assets/design.md`](../assets/design.md).
2. The components that several screens use.
3. `sample.ts` and the screens, each finished before the next one.
4. `flows.ts`, when people get something done across several views.

For a change, search for every screen that uses the component, the value or the wording, and change those too.

### 3. Look at it

Open every screen and flow you drew in the viewer, at each of its sizes. Look at the pictures, not at the code: does anything overlap, get cut off, or break? Does each control lead to what its words promise? Fix what you find and look again.

### 4. Report

- how to open it, and what to look at first
- what you drew or changed, by the names of the screens and views
- whether you looked at it in a browser

## Check

- The **Check** of [design-contract.md](./design-contract.md).
- No `<placeholder>` is left in `design.md`.
