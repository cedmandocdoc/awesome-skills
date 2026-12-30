# Board Contract

## Overview

The form of the board: its folder, how the screens are divided, and what each file holds. People open it to see what the specs say. Whoever builds the product copies its look.

## Guidelines

### The board shows the specs

- A screen is on the board when an FRD lists it under **Screens**, and carries the same name.
- A control, a rule or a fact that no spec holds isn't drawn. The drawing needs it → settle it per [spec-contract.md](./spec-contract.md) → **Settle decisions first**, write it in the spec, then draw it.
- A fact that is still open stands in `[brackets]` on the screen, so that the user notices it.

### Folder

```text
sample.ts                  the data on every screen: facts copied from the specs, and invented people and dates
flows.ts                   the user flows, step by step
system/base.css            fonts, and styles every screen shares
components/<component>/    <Component>.tsx, <component>.css, <component>.design.ts
screens/<app>/             <Screen>.tsx, <screen>.css, <screen>.design.ts
drafts/<question>/         <question>.draft.ts, <Component>.tsx, <question>.css; only while the user is choosing
viewer/, system/define.ts, system/choice.ts, system/tokens.css, package.json, *.config.*   never edited
```

Folders and CSS files are lowercase with hyphens. A screen's file has the name of the screen: "Pick a day" is `pick-a-day.design.ts`, and `PickADay.tsx`. `<app>` is the heading above its table in the FRD, such as `phone`, or any one name when the product has one app.

### How the screens are divided

| Level | Is | Used |
| --- | --- | --- |
| App | What people open separately: a phone app, a back office, the e-mails | Always, as a folder. The viewer names it when there is more than one |
| Area | An entry of the app's main menu, or what people come to do | When an app has more than about 8 screens: `screens/<app>/<area>/`. Addresses leave it out |
| Screen | A row under **Screens** in an FRD | Always |
| View | The same screen, clearly looking different | When it does |

Nothing goes deeper. An area with more than about 8 screens becomes two. In a screen with more than about 8 views, what looks nearly the same isn't drawn, and a dialog or a step with a job of its own becomes a screen in the FRD.

### Values and components

The viewer turns the front matter of `design.md` into CSS by itself:

| In design.md | In CSS |
| --- | --- |
| `colors`, `spacing`, `rounded` | `var(--color-primary)`, `var(--spacing-gutter)`, `var(--rounded-md)` |
| `typography` | A class per style: `class="headline-lg"` |
| `motion` | `transition: opacity var(--motion-surface-enter)` |

- Components and screens use these values. A value used twice belongs in `design.md`.
- A piece that appears more than once, or can look different ways, is a component. Its `purpose` says when to use which look.
- All CSS loads together, so a class starts with the name of its component or screen.

### A screen's file

| Field | Holds |
| --- | --- |
| `viewports` | Every size people will use it at, the main one first |
| `views` | In the order people meet them: name → the props that show it, and a `note` only for what neither the picture nor the specs say |
| `main` | The view that shows best what the screen is for, when it isn't the first |
| `moves` | Only when the user asked for motion: what starts it, what moves, its value in `design.md`, and what happens with less motion |

A screen is one component. Each view is a set of its props, never a component of its own.

### Where a control leads

`data-goto="phone/class"` on a button or a link opens that screen when it is clicked, and `data-goto="phone/class#Cancelling"` one view of it; `data-goto="#Cancelling"` stays on the screen. Name the view when the main one is wrong. When several controls do the same, give them `data-control` with the shared name. A choice, such as a day or a yes, changes only what was clicked: use `useChoice` from `system/choice.ts`, beside its `data-goto`. Apart from that, the screens keep no data.

### User flows

`flows.ts` holds one flow for each of the PRD's **User journeys**, with the same name. Each step names a view (`to`) that a control on the step before leads to, and says in one sentence what the person does or sees there (`text`). When several controls lead there, `use` names the one. What happens in between without a click, such as an answer from someone else, goes in `when`, and the words of a notification, an e-mail or a text in `message`.

### Drafts

A decision that is easier to see than to read becomes a draft: the look, a screen, a component. Each question is a folder, and the viewer shows its options side by side:

| Field | Holds |
| --- | --- |
| `question` | What the user decides, as one question |
| `about` | The components and screens it may change. Leave it out when it is the whole look |
| `viewports` | As in a screen |
| `options` | Two or more. Name → its `component` and `props`, and a `note`: what it gives, and what it costs. What exists now comes first, as "A. As it is now" |

- The options differ only in what the question is about.
- They work where the feel matters: the user can press, choose and type.
- Another round changes the same folder.
- The user has chosen → write the choice in the spec where it applies, with the reason, change the board, and delete the folder.

### Names, words and data

- A name tells someone who doesn't know the product what is there: "Write a quote", not "Look over". It may differ from the words on the screen. Two screens never share one.
- Everything on a screen is the final wording, except what comes from `sample.ts`.
- `sample.ts` tells one story: the same people, dates and amounts on every screen, and totals that add up. Its dates are fixed.
- Leave out what the phone itself draws: the status bar, the keyboard, permission questions.

### Viewer

`npm run dev` in the board's folder opens it. A click on a screen opens that screen: its views stand in a row, and the one in the middle runs. The address `/?frame&id=<app>/<screen>&view=<view>` shows one view alone, for a screenshot.

## Examples

A filled sample of one screen, a draft, and a flow:

```ts
// screens/phone/class.design.ts
export default defineScreen(Class, {
  viewports: ["mobile"],
  base: { item: sample.slowFlow },
  views: {
    "Places left": {},
    "Cancelling": { props: { cancelling: true }, note: "The sheet covers the lower half." },
  },
});
```

```ts
// drafts/failed-message/failed-message.draft.ts
export default defineDraft({
  question: "How should it look when something wasn't sent?",
  about: ["components/notice"],
  viewports: ["mobile"],
  options: {
    "A. As it is now": { component: FailedMessage, props: { look: "line" }, note: "Clear, but it looks much like a form field." },
    "B. Red bar": { component: FailedMessage, props: { look: "bar" }, note: "Nobody misses it. It is the loudest thing on the screen." },
  },
});
```

```ts
// flows.ts
export default defineFlows([
  {
    title: "Cancel a place",
    steps: [
      { to: "phone/home", text: "Sam can't come on Tuesday." },
      { use: "Your next class", to: "phone/class", text: "The class shows that Sam has a place." },
      { to: "phone/class#Cancelling", text: "Sam confirms." },
      { when: "The teacher is told.", message: "Sam can't come on Tuesday.", to: "web/class", text: "The place is free again." },
    ],
  },
]);
```

## Check

- `npm run check` in the board's folder reports no errors. Go through what else it lists:

| It says | Do |
| --- | --- |
| "Not drawn" | Fine when the user asked for only a part |
| "opens nothing" | The control changes something on its own screen, or it needs a `data-goto` |
| "Missing" | The fact is in **Open questions** of a spec |
| A color that no component uses | Fine |

- A search for `#[0-9a-f]{3,8}` in `components/` and `screens/` finds no colors.
