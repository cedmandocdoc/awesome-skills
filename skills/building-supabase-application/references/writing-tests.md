# Writing Tests

## Overview

Use when a table, a database function or an Edge Function is added or changed. Tests come out that first prove who is refused.

## Guidelines

| Changed | Official docs | Our way |
| --- | --- | --- |
| A table | [Testing row rules](https://supabase.com/docs/guides/database/postgres/testing-row-level-security.md) | `tests/<table>_test.sql`. A signed-out visitor, a stranger, and each role that may not do it are refused, for every action. Then one allowed change per role |
| A database function | The same | `tests/<function>_test.sql`. A stranger is refused, each limit holds, and sending it twice makes one change |
| An Edge Function | [Testing Edge Functions](https://supabase.com/docs/guides/functions/unit-test.md) | `functions/tests/<name>/`. Who is refused, what it sends to the database, and what it answers when the save fails. Fake only the database's answer |

Each test makes its own rows. It doesn't read `seed.sql`.

### The guard test

[`../assets/access_guard_test.sql`](../assets/access_guard_test.sql) finds open doors that `supabase issues` misses:

| It says | Meaning |
| --- | --- |
| open to signed-out visitors | `anon` can reach a table or function |
| every field can be changed | The update permission names no fields |
| runs past row rules | A signed-in person can run a `security definer` function |
| rule never checks the caller | A row rule, also one on files, uses nothing from `auth` or `private` |

Close the door, or add a line to `allowed` with the reason. The test also fails when an exception is no longer needed.

## Check

- `supabase test db` passes, and so does `deno test` for a changed Edge Function.
- Remove one row rule: a test fails. Then put it back.
