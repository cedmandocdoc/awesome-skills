# Comparing Drafts

## Overview

Use when several options should be seen side by side: a whole look, a screen, a component. A draft comes out, and after the choice it is gone.

## Guidelines

### 1. Make the draft

Each question is a folder, `drafts/<question>/`, with a `<question>.draft.ts`:

| Field | Holds |
| --- | --- |
| `question` | What the user decides, as one question |
| `about` | The components and screens it may change. Leave it out when it is the whole look |
| `viewports` | As in a screen |
| `options` | Two or more. Name → its `component` and `props`, and a `note` that tells it apart from the others. What exists now comes first, as "A. As it is now" |

- The options differ only in what the question is about.
- Whatever is new stays inside the folder, its values too. The rest of the design doesn't change yet, and doesn't have to exist.
- The user can press, choose and type in an option, where that matters for the choice.

### 2. Show it

Open it in the viewer at each of its sizes and fix what is broken. Tell the user how to open it, and name the options. **Wait for the choice.**

Another round changes the same folder: add the new options, and remove those that the user turned down.

### 3. Put the choice in its place

Move the chosen option to where it belongs, per [drawing-design.md](./drawing-design.md), and delete the folder.

## Examples

```ts
// drafts/failed-message/failed-message.draft.ts
export default defineDraft({
  question: "How should it look when something wasn't sent?",
  about: ["components/notice"],
  viewports: ["mobile"],
  options: {
    "A. As it is now": { component: FailedMessage, props: { look: "line" }, note: "Looks much like a form field." },
    "B. Red bar": { component: FailedMessage, props: { look: "bar" }, note: "The loudest thing on the screen." },
  },
});
```

## Check

- `npm run check` in the design root reports no errors, and lists the question under "To choose".
- After the choice, a search for the names of the options finds nothing.
