# Design Contract

## Overview

The form of every design: its folder, how it is divided, and what each file holds. People open the viewer to see it. An implementer reads the files and copies the look.

## Guidelines

### Design root

Search the repository for an `index.md` whose frontmatter has `doc_type: design-root-index` and this `author`:

```text
54c9a59c-eb33-4860-bff1-a7fc6ae7abea
```

Its folder is the design root:

```text
index.md                   how to open the design and build from it
design.md                  what holds everywhere: every value, and the wording rules
sample.ts                  the data on every screen
flows.ts                   the user flows, step by step
system/base.css            fonts, and styles every screen shares
components/<component>/    <Component>.tsx, <component>.css, <component>.design.ts
screens/<app>/             <Screen>.tsx, <screen>.css, <screen>.design.ts
drafts/<question>/         options to compare; only while the user is choosing
viewer/, system/define.ts, system/choice.ts, system/tokens.css, package.json, *.config.*   never edited
```

Folders and CSS files are lowercase with hyphens. A screen's files have its name: "Pick a day" is `pick-a-day.design.ts` and `PickADay.tsx`. Outside `drafts/` the design holds only what is chosen: remove what was replaced.

### How a design is divided

| Level | Is | Used |
| --- | --- | --- |
| App | What people open separately: a phone app, a back office, the e-mails | Always, as a folder. The viewer names it when there is more than one |
| Area | An entry of the app's main menu, or what people come to do | When an app has more than about 8 screens: `screens/<app>/<area>/`. Addresses leave it out |
| Screen | A place with a purpose of its own | Always |
| View | The same screen, looking different | When it does |

Nothing goes deeper. An area with more than about 8 screens becomes two.

### design.md

It is Google's [DESIGN.md format](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md). The viewer turns its front matter into CSS by itself:

| In design.md | In CSS |
| --- | --- |
| `colors`, `spacing`, `rounded` | `var(--color-primary)`, `var(--spacing-gutter)`, `var(--rounded-md)` |
| `typography` | A class per style: `class="headline-lg"` |
| `motion` | `transition: opacity var(--motion-surface-enter)` |

- Give a name without its kind: `md`, not `rounded-md`. The kind is added.
- Components and screens use these values. A value used twice belongs here.

### Components

A piece that appears more than once, or can look different ways, is a component. Its `purpose` says when to use which look, and `variants` holds each look by name.

### A screen's file

| Field | Holds |
| --- | --- |
| `title` | Its name, when the file name can't hold it, such as "What's next" |
| `order` | Its place in the app, in the order people meet the screens |
| `viewports` | Every size it is drawn for, the main one first |
| `views` | In the order people meet them: name → the props that show it, and a `note` only for what the picture doesn't show, such as when it happens |
| `main` | The view that shows best what the screen is for, when it isn't the first |
| `moves` | Only when something moves: what starts it, what moves, its value in `design.md`, and what happens with less motion |

A screen is one component. Each view is a set of its props, never a component of its own.

### Where a control leads

`data-goto="phone/class"` on a button or a link opens that screen when it is clicked, and `data-goto="phone/class#Cancelling"` one view of it; `data-goto="#Cancelling"` stays on the screen. Name the view when the main one is wrong. When several controls do the same, give them `data-control` with the shared name. A choice, such as a day or a yes, changes only what was clicked: use `useChoice` from `system/choice.ts`, beside its `data-goto`. Apart from that, the screens keep no data.

### User flows

`flows.ts` holds one flow for each thing people get done. Each step names a view (`to`) that a control on the step before leads to, and says in one sentence what the person does or sees there (`text`). When several controls lead there, `use` names the one. What happens in between without a click, such as an answer from someone else, goes in `when`, and the words of a notification, an e-mail or a text in `message`.

### Names, words and data

- A name tells someone who doesn't know the product what is there: "Write a quote", not "Look over". It may differ from the words on the screen. Two screens of one app never share one.
- Everything on a screen is the final wording, except what comes from `sample.ts`.
- `sample.ts` holds the facts that the user gave at its top, and everything invented below them. It is the same story on every screen: the same people, dates and amounts, and totals that add up.
- Leave out what the phone itself draws: the status bar, the keyboard, permission questions.
- All CSS loads together, so a class starts with the name of its component, screen or draft.

### Viewer

`npm run dev` in the design root opens it. A click on a screen opens that screen: its views stand in a row, and the one in the middle runs. The address `/?frame&id=<app>/<screen>&view=<view>` shows one view alone, for a screenshot; a draft is `id=drafts/<question>` with an option as its view.

## Examples

A filled sample of one screen and a flow:

```ts
// screens/phone/class.design.ts
export default defineScreen(Class, {
  order: 2,
  viewports: ["mobile"],
  base: { item: sample.slowFlow },
  views: {
    "Places left": {},
    "Cancelling": { props: { cancelling: true }, note: "The sheet covers the lower half." },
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

- `npm run check` in the design root reports no errors. "opens nothing" means that a control changes something on its own screen, or needs a `data-goto`. A color that no component uses is fine.
- A search for `#[0-9a-f]{3,8}` in `components/` and `screens/` finds no colors.
