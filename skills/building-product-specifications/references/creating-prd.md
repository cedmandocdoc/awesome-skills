# Creating PRD

## Overview

Use to write or change `<docs-root>/prd.md`, the product as a whole.

## Guidelines

### 1. Settle

Read the user's brief, `README.md` and `AGENTS.md`. Then [spec-contract.md](./spec-contract.md) → **Settle decisions first**. A new PRD always settles:

- Where the app runs (web, phone, both), and its language, currency and country
- What can't change: a service that must stay, a law, a date, a budget
- What has to come over from the way it is done today, such as customers in a spreadsheet
- The key entities, and how many of one belong to another
- Who may join, and which role grants which
- What the first version leaves out
- **Expected scale:** how many people and main records at launch and after 3 years
- What success is measured by, and its target
- What the product does with money and personal data, when it holds any

### 2. Write

Template: [`../assets/prd.md`](../assets/prd.md). [spec-contract.md](./spec-contract.md) → **Write**.

| Section | Rule |
| --- | --- |
| **Constraints** | Only what is decided from outside or can't change. What has to come over also gets its place in **Features** |
| **Key entities** | The things the product is about, in the words its people use. "Belongs to" says how many: one household has many tools, a tool has one household. Fields stay out |
| **Roles and access rules** | The only place roles are defined. One row per role, with Anonymous and every system actor, such as a scheduled job. Scope is `global`, `per <container>` or `per resource`. Below the table: own or any, and what happens when a role is taken away |
| **Business rules** | What must always be true, whichever feature is used: "One tool is never lent to two people at once" |
| **User journeys** | One per thing a persona comes to do, start to finish across features. Steps are actions and results, not screens |
| **Features** | In build order: a feature comes after those it needs |
| **Expected scale** | Stands only here. Every other document reads it |

### 3. Report

[spec-contract.md](./spec-contract.md) → **Check**, then **Report**.

## Check

- Each step of a journey has a feature that does it.
- Each key entity is used by a feature, and each thing the features name is a key entity.
- Each feature stands after every feature it needs.
