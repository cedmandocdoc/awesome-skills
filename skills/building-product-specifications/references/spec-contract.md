# Spec Contract

## Overview

Rules for every spec: where it lives, how its decisions get settled, what goes in, and what the user hears at the end.

## Guidelines

### Documents

| Document | Path | Holds |
| --- | --- | --- |
| PRD | `<docs-root>/prd.md` | The product: why, for whom, constraints, key entities, roles, business rules, journeys, expected scale, features in build order |
| FRD | `<docs-root>/features/<slug>/frd.md` | One feature: requirements, access, statuses, screens |
| TRD | `<docs-root>/trd.md` | The whole system: stack, data, external services, environments |
| Feature TRD | `<docs-root>/features/<slug>/trd.md` | The hard technical core of one feature, such as a calculation engine or an AI assistant |
| Design | `<docs-root>/design.md` | How the product looks and speaks: every value, and the wording rules |
| Board | `<docs-root>/board/` | The drawings of the screens. It decides nothing |

- `<slug>` is the feature's name in PRD **Features**, in lowercase with hyphens.
- A fact lives in one document. The others point to it by name: a role, a feature, `FR-2`.
- Each thing the product is about has one name, the one in PRD **Key entities**, in every document.
- Web, mobile and API differences are a section inside the document, never a separate file.
- **The words decide.** When the board shows something else, the words win. A change starts in the words, then goes to every document and every screen it reaches, in the same task.

### Docs root

Search the repository for an `index.md` whose frontmatter has `doc_type: docs-root-index` and this `author`:

```text
7f3a9c2e-1b4d-5e8f-a6c3-2d9e8f1b4c5a
```

Its folder is the docs root.

### Settle decisions first

1. Read what the guide lists. Collect every answer the document needs that the user, the specs and the project don't give.
2. Sort each one:

| Kind | Do |
| --- | --- |
| Costly to change once built: key entities and how they relate, who or what comes first, money, access, statuses, what is kept or deleted, external services, scope | Put it in the table |
| Anything smaller | Decide it, and list it in the final report |

3. Show the table in one message, costliest first, with one recommended answer per row, then wait:

```markdown
| # | Decision | Recommended | Why |
| --- | --- | --- | --- |
| 1 | Two members want the same tool on Saturday. Who gets it? | Whoever asked first | Everyone can see why, and nobody has to choose |
| 2 | Who pays for a broken tool? | The borrower, up to the price the owner listed | Owners stop lending without it |

Reply "ok" to take them all, or give the numbers to change.
```

- No open decision → write straight away.
- The user leaves a row open, says to go ahead without asking, or nobody can answer → write with the recommended answer, and put the row in **Open questions**.
- A fact that only the user knows, such as a price or an address, is never invented: it goes in **Open questions**.
- The request goes against a spec → add a row that names both sides.

### Write

| File | Do |
| --- | --- |
| Missing | Fill the guide's template |
| Exists | Read it whole and change it in place, keeping its headings and IDs |

- Facts, not code: say what is true, not how the code does it. Files, functions, components, column names, queries and endpoints stay out.
- Only what differs from the usual. How an app usually loads, fails or checks a form stays out, unless this product does it in its own way.
- Write a settled decision where it applies, with its reason: `A loan lasts 7 days, because that covers one weekend project.` An option that was turned down goes in the same reason. The user gave none → `decided by the product owner`, never an invented one. A changed decision replaces the old one and its reason.
- Leave out a section with nothing to say, except **Roles and access rules** and **Access**.
- Write only the document the user asked for. In the others, change only the lines it makes untrue, and add what the user agreed to add.

### Report

- **Decided alone:** each decision the user didn't make, with its reason
- Contradictions found, and how each ended
- Open questions

## Check

Read the finished document against the PRD, the TRD, and every FRD that shares an entity, a role or a dependency with it. Search all specs and the board for each name and number you changed, and for totals that contain a changed number.

- A number, limit, role or status has one value everywhere, and is told in one document.
- Each key entity has one name everywhere.
- Nothing here is out of scope in the PRD, and every feature it depends on is built before it.
- Nothing is deleted while a record that is kept still needs it.
- Every line passes **Write**, and no `{{placeholder}}` is left.

Fix a contradiction that the user's answers already settle, in every file it touches. Ask about any other.
