# Creating FRD

## Overview

Use to write or change `<docs-root>/features/<slug>/frd.md`: one feature, with its requirements and its screens.

## Guidelines

### 1. Settle

Read `prd.md`, `trd.md`, and every FRD this feature depends on or that names it under **Dependencies**. Then [spec-contract.md](./spec-contract.md) → **Settle decisions first**.

A role, a key entity or the feature itself is missing in the PRD → add it there before using it here. There is no PRD → recommend writing it first. Turned down → name the roles in **Access** and go on.

### 2. Write

Template: [`../assets/frd.md`](../assets/frd.md). [spec-contract.md](./spec-contract.md) → **Write**.

| Section | Rule |
| --- | --- |
| **Functional requirements** | One heading per thing a person or the system does. Acceptance criteria are concrete cases with real values, not the rule again |
| **States and edge cases** | Statuses of a record, not of a screen. Edge cases only where features meet, or for a mistake in an act that is hard to undo |
| **Access** | One row per act, one column per PRD role that may do any of them. Each cell is `Allowed`, `Own <entity> only`, `Denied` or `Allowed when <condition>` |
| **Screens** | One row per page, dialog or step. Several apps, such as phone and shop → a table for each, under a heading with its name. **Shows** holds the facts a person needs. **Inputs** holds each thing they fill in or choose, with the required ones marked `*`. Notes hold only exact words and layout the user gave, and what differs from the usual |
| **Dependencies** | What this feature needs, and what it changes in others. A changed feature that has an FRD gets a line there that points back: `Checkout FR-3 limits this` |

### 3. Report

[spec-contract.md](./spec-contract.md) → **Check**, then **Report**.

## Check

- Each thing a person does under **Functional requirements** has a screen to do it on.
- Each **Leads to** names a listed screen or a feature.
- Each status can be reached, and can be left unless it is final. No edge case moves a record in a way the table doesn't.
