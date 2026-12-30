# Creating TRD

## Overview

Use to write or change `<docs-root>/trd.md`, the system as a whole, or `<docs-root>/features/<slug>/trd.md`, the hard technical core of one feature.

## Guidelines

### 1. Choose the file

| The request covers | File |
| --- | --- |
| The system, or a feature that only stores, shows and changes records | Product `trd.md` |
| A feature whose method needs its own explanation to be built correctly | Feature `trd.md`, with only what the product `trd.md` doesn't hold |

Asked for a feature TRD without such a core → say so, and put its technical facts in the product `trd.md`.

### 2. Settle

Read `prd.md`, the FRDs, `trd.md`, and the project's `README.md`, `AGENTS.md` and package files. Then [spec-contract.md](./spec-contract.md) → **Settle decisions first**. Settle each part of the stack the project doesn't fix, where each part runs, which external services are used, and how long data is kept.

### 3. Write

Template: [`../assets/trd.md`](../assets/trd.md). [spec-contract.md](./spec-contract.md) → **Write**.

| Section | Rule |
| --- | --- |
| **Architecture** | One Mermaid `flowchart` and a few lines |
| **Data model** | One row per PRD key entity that needs one. Fields that carry a rule, in plain words. Protected fields: who may not see or change them. How entities relate stays in the PRD |
| **Method** | Feature `trd.md` only: inputs, steps in order, rounding and limits, and one worked example with numbers |
| **External services** | Every service outside the app that it talks to, what it is for, and what data it receives |
| **Security and authentication** | How people sign in, and where PRD **Roles and access rules** and FRD **Access** are enforced |
| **Environments and deployment** | What runs where, its address, and how a release happens (push to `main`, the platform's Git link, by hand). A platform still undecided is an open question |

### 4. Report

[spec-contract.md](./spec-contract.md) → **Check**, then **Report**.

## Check

- Each service that an FRD needs is listed under **External services**.
- Work the example of a **Method** by hand: the result is the same.
