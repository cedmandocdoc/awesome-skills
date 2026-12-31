# Managing Workspace

## Overview

Use when starting a repository for several apps, or when adding an app, a shared package, or a script. A repository comes out that follows the official docs, with one root command per app.

## Guidelines

In each row, learn the part from the official docs, then do it our way. Once `turbo` is installed, read its docs in `node_modules/turbo/docs/README.md` instead of the website, because they match the installed version.

| Part | Official docs | Our way |
| --- | --- | --- |
| Root files | [Structuring a repository](https://turborepo.dev/docs/crafting-your-repository/structuring-a-repository.md), [pnpm workspaces](https://pnpm.io/workspaces) | Write them yourself. `create-turbo` adds sample apps |
| Folders | [Package types](https://turborepo.dev/docs/core-concepts/package-types.md) | Apps in `apps/`, shared code in `packages/`. A package anywhere else, such as `e2e/`, gets its own line in `pnpm-workspace.yaml` |
| Shared package | [Internal packages](https://turborepo.dev/docs/core-concepts/internal-packages.md) | Its name ends in its folder: `packages/money` is `@shop/money` |
| Root commands | [Running tasks](https://turborepo.dev/docs/crafting-your-repository/running-tasks.md) | One per app and script, as below, instead of one `dev` or `build` for everything |
| `AGENTS.md` | None | Add the line in **Examples** to the one at the root |

### Root commands

A root command is named `<folder>:<script>`. When a script is added, renamed, or removed, change its root command too.

| The script | Root command |
| --- | --- |
| Its result can be cached, or another package must be built first: build, type check, lint, tests | `"web:build": "turbo run build --filter=@shop/web"` |
| Anything else: a dev server, a database, a phone simulator | `"web:dev": "pnpm --filter @shop/web dev"` |

To run one task in every package, use `pnpm turbo run <task>`.

## Examples

The line for `AGENTS.md`:

```md
- pnpm and Turborepo. Read `node_modules/turbo/docs/README.md` before changing the setup. Root commands are named per app: `pnpm web:dev`.
```

## Check

- `pnpm -r list --depth -1` shows every package of the repository.
- Every root command starts.
