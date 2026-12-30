# Building Edge Function

## Overview

Use for work with a secret, an outside service or a sign-in account, for webhooks, and for work on a schedule. A function, its settings and its tests come out.

## Prerequisites

Supabase's [`supabase-server`](https://github.com/supabase/server/blob/main/skills/supabase-server/SKILL.md) skill. It comes with `@supabase/server`, the library that every function uses.

## Guidelines

In each row, learn the part from the official docs, then do it our way. Where they differ, our way wins.

| Part | Official docs | Our way |
| --- | --- | --- |
| A new function | [Managing dependencies](https://supabase.com/docs/guides/functions/dependencies.md) | `supabase functions new <name> --auth <mode>`. It also adds the function to the config, with the right `verify_jwt` |
| Files | [Testing](https://supabase.com/docs/guides/functions/unit-test.md) | `index.ts` reads the request and answers it. Each decision is a plain function in its own file beside it |
| Saving | [Transactions](https://github.com/supabase/server/blob/main/docs/postgres.md) | Several changes go through one database function. Each query of the library runs on its own, so a failure halfway leaves half the changes |
| Errors | | `errorResponse`, never the `{ error }` of the docs' examples |
| Secrets | [Config and secrets](https://supabase.com/docs/guides/local-development/managing-config.md) | Declare each as `env(NAME)` under `edge_runtime.secrets`, per [changing-settings.md](./changing-settings.md) → **Secrets** |
| Webhooks | [Stripe's example](https://supabase.com/docs/guides/functions/examples/stripe-webhooks.md) | Check the sender's signature. The database function stores the event's ID together with the change, and does nothing when the ID is already there |
| Schedules | [Scheduling](https://supabase.com/docs/guides/functions/schedule-functions.md) | Each one is a named `cron.schedule` in `schemas/schedules.sql`. It runs SQL when SQL can do the work, else it calls the function |

## Check

- `index.ts` holds no decision about the product.
- A search for `{ error` in the function's answers finds nothing.
- The changes under [supabase-app-contract.md](./supabase-app-contract.md) → **What the release must know** are made.
