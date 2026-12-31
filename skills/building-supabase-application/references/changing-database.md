# Changing Database

## Overview

Use when a table, its access, a database function, a bucket, or rows the app needs are added or changed. Schema files, a migration and tests come out.

## Guidelines

In each row, learn the part from the official docs, then do it our way. Where they differ, our way wins.

### Change the schema

1. Edit the files in `schemas/`. The [docs](https://supabase.com/docs/guides/local-development/declarative-database-schemas.md) list what schema files can't hold.
2. Run `supabase db schema declarative sync -f <name> --no-apply --fail-on-destructive`. It stops and writes nothing when data would be lost. When the loss is intended, ask the user, then run it without that flag.
3. Read the migration it wrote, then run `supabase migration up`.
4. Commit the schema files and the migration together.

These two are written by hand, in a file made with `supabase migration new <name>`:

| Change | Why |
| --- | --- |
| A rename, also of the checks and indexes named after it. Make the same change in the schema file | The tool writes "drop, then add", which loses the data |
| Rows the app needs, such as categories | Schema files hold no rows |

The check runs on an empty database, so it can't see what happens to records that exist online. A new required field therefore gets a default. When no default fits, add it as optional and fill it, then make it required in a later release.

### Access

A table, who may reach it, its row rules and its test change together.

| Part | Official docs | Our way |
| --- | --- | --- |
| Reach | [Securing your API](https://supabase.com/docs/guides/api/securing-your-api.md) | `defaults.sql` closes everything. Each schema file opens what it adds, only to the role that needs it. `service_role` too gets a permission only when an Edge Function uses it |
| Areas | | `public` is what the app can reach. `private` holds helpers, and tables the app never reads |
| Row rules | [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security.md) | One rule per action |
| Fields a person must not change | [Column Level Security](https://supabase.com/docs/guides/database/postgres/column-level-security.md) | They get their own table, or the update permission names the fields that may change: `grant update (title, status)` |
| Roles | [Security definer functions](https://supabase.com/docs/guides/database/postgres/row-level-security.md#use-security-definer-functions) | One helper in `private` reads the membership table, and every row rule asks it. Grant `execute` on it to `authenticated`, or the row rules fail |
| Files | [Storage access control](https://supabase.com/docs/guides/storage/security/access-control.md) | Declare the bucket in the config, under `storage.buckets`: private, with a size limit and allowed types. Its row rules sit in `schemas/<bucket>.sql` |

### Database functions

| Part | Official docs | Our way |
| --- | --- | --- |
| Rights | [Database functions](https://supabase.com/docs/guides/database/functions.md) | With the caller's rights, in `public`. A function that must do more than the caller may, such as keep a limit, sits in `private` as `security definer`, behind a thin one in `public` |
| Order of work | | Check the caller and lock the record in one query, with `for update`. Then check the limit, then change everything. Without the lock, two people both get the last seat |

### Saving safely

| Case | Our way |
| --- | --- |
| The same save arrives twice | The app makes the ID of the new record, and a second save with that ID changes nothing. Store a separate [request ID](https://google.aip.dev/155) only for payments, messages, or a change to several records without a main one |
| Several people edit one record | It has a `version`, and the app sends back the one it loaded. A trigger [refuses an old version](https://google.aip.dev/154) with `version_conflict` and 409, and adds 1 to a good one |

### Fields, rows and counts

| What | Our way |
| --- | --- |
| A status | `text` with a check, not an enum |
| Rows the app needs | A migration |
| Samples | `seed.sql`, never online |
| Written content | An admin screen, or a script that can run again |
| A count | Always `count: "exact"`. An estimate also counts records the person may not see |

## Check

- The migration has no `drop` that nobody asked for.
- Every new table has row rules, permissions, and a test in `tests/`.
- Every `security definer` function is in `private`.
- The commands under [supabase-app-contract.md](./supabase-app-contract.md) → **Check** pass.
