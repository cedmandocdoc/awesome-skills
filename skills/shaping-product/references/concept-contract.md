# Concept Contract

## Overview

Shared rules for every `shaping-product` recipe: the concept root and its layout, the forms, `concept.md`, `design.md`, the identity rules, the tiles, the premium bar, and the generic defaults to leave out.

## Guidelines

### Author signature

Static UUID identifying files created by this skill:

```text
099219f2-9722-41ca-8d06-6af9a088d615
```

Every `<concept-root>/index.md` and `concept.md` carries this value in frontmatter `author`.

### Output layout

```text
<concept-root>/                # default: concept/; one product per root
  index.md                     # root marker: product, intention, form, direction
  concept.md                   # the job, benchmark, core view, system map, hero flow, glimpses, sample world
  design.md                    # tokens and identity, DESIGN.md format
  identity-a.html              # the three tiles, while the user picks
  identity-b.html
  identity-c.html
  identity.html                # the picked tile
  fonts/                       # font files the tiles load, each with its licence file
  images/                      # photos, drawn SVG objects, the texture tile, an icon family's licence
  images/credits.md            # one row per photo not made in the root: file, source URL, author, licence, date read
```

Another product gets its own root (`concepts/<slug>/` when a repo holds several), never inside another root. Templates: [`../assets/index.md`](../assets/index.md), [`../assets/concept.md`](../assets/concept.md), [`../assets/design.md`](../assets/design.md).

### Resolve concept root

Search the repository for `index.md` with frontmatter `doc_type: concept-index`, `generated_by: shaping-product`, and `author` = **Author signature**.

| Matches | Action |
| --- | --- |
| One | Use it |
| Several | Use the one whose `@`-path, `product` or `intention` matches the request; ask when unclear (list each `index.md` path) |
| None | `SKILL.md` → **Setup** creates one |

Read and write only under the resolved root. Mirror `product`, `intention`, `form` and `direction` into its `index.md` on every change.

### Forms

The form is the device the people doing the hero flow use: `phone` (an app, 390×844 screens), `desktop` (a web app, 1440×900 screens in a browser window) or `website` (a business's public site, pages 1440 and 390 wide). Back-office work at a desk is `desktop`.

### concept.md

About 1,500 words at most: tables and short lines, no narration. From [`../assets/concept.md`](../assets/concept.md): frontmatter `doc_type: concept`, `generated_by: shaping-product`, `author` = **Author signature**, `product`, `audience`, `form`; the sections **Job**, **Benchmark**, **Core view**, **System map**, **Hero flow**, **Glimpses** (when the request asks for them), **Sample world**.

### design.md

A compact [DESIGN.md](https://github.com/google-labs-code/design.md) from [`../assets/design.md`](../assets/design.md): the YAML tokens (`colors`, `typography`, `rounded`, `spacing`) and the sections **Overview**, **Identity**, **Colors**, **Typography**, **Layout**, **Shapes**, **Components**, **Do's and Don'ts**, **Voice**. Only tokens the picked tile uses; **Identity** one row per template field.

### Identity rules

The signature component is the core view's component, made from a real object of the trade:

| Rule | Holds when |
| --- | --- |
| It works | It shows the hero flow's real data (each tooth's history, the day's 8 slots), never decoration |
| It changes | It has 2–4 states across the hero flow, each on its own screen |
| It recurs | On at least half the hero flow's screens, the done state included |
| It's bounded | design.md names where it never appears (inputs, the money field, navigation) |
| One moment | One state change is its expressive moment, on a happy step (an order ready, a treatment done), never on money owed, a deduction or an error |

- Every cue sits outside the header, so the screens read as this product whatever name the header holds; never a logo, a wordmark or a mascot, which belong to the header's brand.
- Navigation, tabs, inputs and labels stay as users expect them.
- Money, rules and errors read plain; warmth only at the done state.

### Tiles

A tile is one static 1440×900 HTML sheet of a direction, from the tokens it proposes, loading only the root's `fonts/` and `images/`:

- The core view's screen at its form's size: a phone screen beside the sheet; a desktop screen or a website's first view at 0.6 scale above it.
- The signature component in each of its states, with the screen each sits on.
- The colours with their roles, the type with what each face sets, the imagery, the material.
- The persona's traits, and the motion and sound in words with their numbers.

The three tiles differ in the core view's idea or in the identity, never only in colour.

### Premium bar

| Check | Passes when |
| --- | --- |
| Core view | It draws the core object (a chart, a board, a map, a timeline, a floor plan), never a list, a table or a plain card, and answers the job's main question in one look |
| Benchmark | It does what the best products' core views do, and one thing better for this audience |
| System | 5–9 modules with roles and named rules; the hero flow passes through at least 2 |
| Hand-off | One record (its id, name and amount) recurs on 2–3 hero-flow screens as it moves to the next module, with the step that sends it |
| Rules | A rule fires on the core object with the trade's local values (a fee, an interval, a rate), shown as a warning or a breakdown whose numbers add up |
| Roles | At least two roles see the same record in their own view, on their own device |
| Real data | The sample data holds 4–6 of the job's messy states (a missing tooth, a full day, a partial payment, a no-show, an overdue bill), not only happy rows |
| Honest | Every automation is named as what it is ("Auto-closed", "Suggested"); "AI" only where a model does the job |
| Generic | None of **Generic defaults** without a reason in the trade |

### Generic defaults

Leave out unless the trade itself justifies one: cream with a brown or terracotta accent as flat colour; one accent on white cards on a sidebar; one radius on every card; Inter, Space Grotesk or the system stack as the only face; purple-to-blue gradients; all-caps letter-spaced eyebrow labels; emoji or clip-art icons; people drawn; a dashboard of stat tiles as the core view.

## References

- Ipsos, distinctive assets (product form 31 % Gold, colour 4 %): https://www.ipsos.com/en-uk/be-distinctive-everywhere
- Google, M3 Expressive research ("no amount of emotion can compensate for a lack of clarity"): https://design.google/library/expressive-material-design-google-research
- GoCardless, overshoot on "positive moments only": https://brand.gocardless.com/motion
- Anthropic, frontend-design skill (generic defaults): https://github.com/anthropics/skills/tree/main/skills/frontend-design
