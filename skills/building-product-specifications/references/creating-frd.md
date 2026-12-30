# Creating FRD

## Overview

Use to write or change `<docs-root>/features/<slug>/frd.md`: one feature, with its requirements and its screens.

## Guidelines

### 1. Settle

Read `prd.md`, `trd.md`, and every FRD this feature depends on or that names it under **Dependencies**. Then [spec-contract.md](./spec-contract.md) → **Settle decisions first**. Open decisions hide in three places:

| Look at | Example |
| --- | --- |
| Where this feature meets another | A member leaves the group while a tool is still lent out |
| Acts that are hard to undo | A paid booking is canceled |
| Who or what comes first: order, ties, what counts, from when until when | Two members want the same tool on Saturday. Does "7 days" include the first one? |

| Missing | Add a row that recommends |
| --- | --- |
| `prd.md` | Writing the PRD first. Turned down → name the roles in **Access** and go on |
| A role or a key entity in the PRD | Adding it there, before using it here |
| The feature in PRD **Features** | Its place in the build order |

### 2. Write

Template: [`../assets/frd.md`](../assets/frd.md). [spec-contract.md](./spec-contract.md) → **Write**.

| Section | Rule |
| --- | --- |
| **Functional requirements** | One heading per thing a person or the system does. Acceptance criteria are concrete cases with real values, not the rule again |
| **States and edge cases** | Statuses of a record, not of a screen. Edge cases only where features meet, or for a mistake in an act that is hard to undo |
| **Access** | One row per act, one column per PRD role that may do any of them. Each cell is `Allowed`, `Own <entity> only`, `Denied` or `Allowed when <condition>` |
| **Screens** | One row per page, dialog or step. **Shows** holds the facts a person needs. **Inputs** holds each thing they fill in or choose, with the required ones marked `*`. Notes hold only exact words and layout the user gave, and what differs from the usual |
| **Dependencies** | What this feature needs, and what it changes in others. A changed feature that has an FRD gets a line there that points back: `Checkout FR-3 limits this` |

### 3. Report

[spec-contract.md](./spec-contract.md) → **Check**, then **Report**.

## Check

- Each thing a person does under **Functional requirements** has a screen to do it on.
- Each **Leads to** names a listed screen or a feature.
- Each status can be reached, and can be left unless it is final. No edge case moves a record in a way the table doesn't.
