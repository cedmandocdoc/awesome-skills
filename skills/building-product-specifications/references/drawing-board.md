# Drawing Board

## Overview

Use to draw screens that the specs name, or to change what the board shows.

**Only a part of an existing app**, such as its settings → specs and drawings for that part, and nothing else.

## Guidelines

### 1. Read

Read `design.md`, the PRD, and the FRD of each screen you will draw or change. One is missing → write it first, per its guide.

A request that changes what the product does, such as a new button or another rule, starts in the spec. One that changes only how something looks or reads starts here, or in `design.md` when it should hold everywhere.

### 2. Draw

1. The components that several screens use.
2. The screens, flow by flow, each finished before the next one. Each view that looks clearly different is drawn.
3. `flows.ts`.

For a change: search for every screen that uses the component, the value or the wording, and change those too. The user wants to compare → make a draft, and wait for the choice.

### 3. Look at it

Open every screen and flow you drew in the viewer, at each of its sizes. Look at the pictures, not at the code:

- Does anything overlap, get cut off, or break badly?
- Do the screens look like one product?
- Does each control lead to what its words promise?
- Does each screen show and ask for what its row in the FRD says, and nothing more?

Fix what you find and look again. Without a browser, say in the report that nobody looked at it.

### 4. Report

- how to open the board, and what to look at first
- what the drawing showed to be missing in the specs, and how it was settled
- [spec-contract.md](./spec-contract.md) → **Report**

Ask for changes by the name of the screen and the view.

## Check

- The **Check** of [board-contract.md](./board-contract.md).
- Every user journey of the PRD that the drawn screens cover can be followed in the user flows.
