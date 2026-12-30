# Supabase App Contract

## Overview

The folders, names, and choices that hold for every task.

## Prerequisites

Supabase's own skills are the base. Read `supabase` first. When SQL is written, also read `supabase-postgres-best-practices` and the rule files the task needs.

## Guidelines

### Where we differ from Supabase's skills

Our way wins.

| Part | They say | Our way |
| --- | --- | --- |
| Changing the schema | Schema files, or migrations by hand | Schema files |
| IDs | Numbers, or IDs in time order | `uuid` for a record the app creates, because the app makes the ID and can then send the same save twice. `bigint generated always as identity` for a row only the database writes, such as a log |
| Roles | In the sign-in token | In a membership table, because a role in the token stays until the token is refreshed, also for a person who was removed |

### Find the backend

The Supabase folder is the one with `config.jsonc` or `config.toml`. Search the repo for it before anything else.

| Found | Do |
| --- | --- |
| None | Create it first, per [scaffolding-application.md](./scaffolding-application.md) |
| It has `schemas/` | Follow this skill |
| It has migrations but no `schemas/` | Ask the user. Either keep its way of working: migrations by hand, and no schema files. Or move to [schema files](https://supabase.com/docs/guides/local-development/declarative-database-schemas.md) first, as a change of its own |

Supabase's tool is a dev dependency of the root `package.json`, so that people and GitHub use one version. In this skill, `supabase` means that copy: `npx supabase`, with `--workdir <parent>` when the Supabase folder isn't at the root, such as `--workdir apps`.

### Folders

Create each file only when it is needed. This is an outline, not a set of files to copy:

```text
supabase/
  config.jsonc                — all settings, buckets and functions
  schemas/defaults.sql        — closes everything by default
  schemas/orders.sql          — one table, with who may reach it
  schemas/cancel_order.sql    — one database function, with who may call it
  schemas/schedules.sql       — everything that runs on a schedule
  migrations/                 — written by the tool, except renames and rows
  seed.sql                    — samples, never online
  functions/send-invoice/
    index.ts                  — reads the request and answers it
    invoiceLines.ts           — a decision, without the request
    deno.json                 — the imports of this function and its tests
  functions/_shared/          — what several functions use
  functions/tests/send-invoice/
  tests/orders_test.sql       — one table or database function
  .env.local                  — local values of secrets, never committed
```

### Which part does the job

Take the first row that fits.

| Job | Part |
| --- | --- |
| Needs a secret, an outside service, or a sign-in account | An Edge Function |
| Changes several records together, or checks a limit first | A database function |
| Reads or saves one table | The table itself, guarded by its row rules |

### Names

| What | Name |
| --- | --- |
| A table | Plural: `orders` |
| A link to another table | `customer_id` |
| A moment | `created_at`, `paid_at`, as `timestamptz` |
| Inputs and variables of a database function | `p_order_id`, `v_total` |
| A row rule | A sentence: "Members can read orders" |
| An error code of our own | `not_enough_seats` |

### Errors

Tables, database functions and Edge Functions all answer `{ code, message, details, hint }`, the form Supabase already uses. Add a code of our own only when the app must react to it.

| From | How |
| --- | --- |
| A database function | `private.raise_error('not_enough_seats', 'Not enough seats are left', 409)`, from [`../assets/raise_error.sql`](../assets/raise_error.sql) |
| An Edge Function | `errorResponse`, from [`../assets/errorResponse.ts`](../assets/errorResponse.ts), copied to `functions/_shared/`. An error from the database is passed on as it is |

### What the release must know

The release sends only what its files name. Without these changes it can stay green while something is missing online. They apply once the workflow exists.

| Added | Also change |
| --- | --- |
| A secret | Its name in `deploy-supabase.yml`, in `env` and in the loop, and a row in `DEPLOYMENT.md` |
| The first secret, Edge Function or bucket | Its line in `deploy-supabase.yml`: `secrets set`, `functions deploy` or `seed buckets` |
| The first Edge Function | The steps for types and functions in `check-supabase.yml` |

### Types

`supabase gen types typescript` writes the types of the database. Each place that needs them gets its own generated copy: one in the API folder of each app, and `functions/_shared/database.types.ts`.

### Conflicts

A requirement that contradicts a rule here is a conflict. Tell the user and wait for the decision.

## Check

Run these before the work is done. They are the steps of [`../assets/check-supabase.yml`](../assets/check-supabase.yml).

| Command | Passes when |
| --- | --- |
| `supabase db schema declarative sync --exit-code` | The migrations make what `schemas/` describes |
| `supabase test db` | Every database test passes |
| `supabase db lint --schema public,private --fail-on error` | No database function has a mistake inside |
| `supabase issues --fail-on warning` | Supabase finds no issue |
| `supabase gen types typescript`, into each copy | The new types are part of the change |
| `deno check` and `deno test`, for a changed Edge Function | Both pass |
