# awesome-skills

A catalog of installable [agent skills](https://www.npmjs.com/package/skills) for coding agents such as Cursor, Claude Code, Codex, and OpenCode. Each skill lives under `skills/` and installs on its own. Every `SKILL.md` has the same sections: **Setup**, when something must exist first (one table of what you provide, what the agent asks, and what it creates — each row with a check, so the agent knows whether the skill can run), **Workflow**, and **Recipes**. Ask your agent "Set up <skill>" or "Is <skill> ready?" to run its setup.

## Install

Install skills from this repository with the [skills CLI](https://www.npmjs.com/package/skills):

```bash
npx skills add cedmandocdoc/awesome-skills
```

The CLI walks you through which skills to install and where to put them (project or global). To see what is available without installing:

```bash
npx skills add cedmandocdoc/awesome-skills --list
```

### Common options

| Option | Description |
| --- | --- |
| `-g, --global` | Install to your user directory instead of the current project |
| `-s, --skill <name>` | Install one or more skills by folder name (repeat or pass multiple) |
| `-a, --agent <agent>` | Target a specific agent (e.g. `cursor`) |
| `-y, --yes` | Skip confirmation prompts |
| `--copy` | Copy files instead of symlinking |

Examples:

```bash
# Install only the goal-delivery skill
npx skills add cedmandocdoc/awesome-skills --skill delivering-goal

# Install several skills
npx skills add cedmandocdoc/awesome-skills --skill building-react-web-application --skill managing-monorepo

# Install to Cursor globally, non-interactive
npx skills add cedmandocdoc/awesome-skills -g -a cursor -y

# Try a skill without installing (pipes a prompt to your agent)
npx skills use cedmandocdoc/awesome-skills@delivering-goal --agent cursor
```

Source formats also work: full GitHub URL, a path to a single skill, or a local clone (`npx skills add ./awesome-skills`). See the [skills package README](https://www.npmjs.com/package/skills) for the full CLI reference.

## Available skills

| Skill | What it does |
| --- | --- |
| [`managing-discussions`](skills/managing-discussions/) | Keep any discussion in files while it goes on, so that a new chat can continue it and knows what you think now — what you agreed to, what is only proposed, what is open, and what was dropped and why. Files live in `~/.awesome-skills/`, never in the repository. Invoke explicitly. |
| [`delivering-goal`](skills/delivering-goal/) | Deliver a goal that is too big for one chat until it is really done — phases you confirm, a fresh agent for each one, findings passed on, and phases that verify the work, by an agent that didn't build it. Stop at any moment and continue in a new chat. Goals live in `~/.awesome-skills/`, never in the repository. Invoke explicitly. |
| [`managing-monorepo`](skills/managing-monorepo/) | TypeScript pnpm + Turborepo workspace: `apps/` vs `packages/`, imports (`exports`, `workspace:*`), and package runners (`<dir>:<script>`). |
| [`building-product-specifications`](skills/building-product-specifications/) | Write a complete product spec in short markdown — a PRD for the product, an FRD per feature, and a TRD for the system. Asks you only what is costly to change, decides the rest, and lists it. Invoke explicitly. |
| [`building-design`](skills/building-design/) | Give a design one structure, from any input, even one sentence — a `design.md` with the colors, type, spacing, and wording rules, and a board in the browser with the components, screens, user flows, and drafts to compare. You and your agent do the designing; an implementer sees exactly what it looks like. Invoke explicitly. |
| [`building-better-applications`](skills/building-better-applications/) | Proven patterns for how an application works, on the screen and behind it, on any stack — loading data, errors, navigation, page layout, lists, search, forms, saving, sign-in, access, payments, notices, background work, files, first use, and more. No code; use it to specify, design, build, or review. |
| [`building-tests`](skills/building-tests/) | Write and maintain end-to-end tests that use the apps as a person would, and prove that people can finish the main things a product is for — also when a path crosses web and phone apps. Playwright runs every test, Maestro does the steps on a phone. |
| [`building-react-web-application`](skills/building-react-web-application/) | Make every Vite + React app come out with the same structure, by settling the choices the official docs leave open — folders, names, shared code, pages, data, forms, errors, UI parts, styling, and tests, on one fixed stack (TypeScript, TanStack Router, Query, and Form, Zod, Base UI, Tailwind CSS 4, Zustand). |
| [`building-react-native-application`](skills/building-react-native-application/) | Make every Expo app, and its release to the App Store and Google Play, come out with the same structure, by settling the choices the official docs leave open — folders, names, shared code, screens, links, data, forms, errors, UI parts, styling, tests, and releases, on one fixed stack (TypeScript, React Navigation, TanStack Query and Form, Zod, `@rn-primitives`, NativeWind, Zustand). Requires [callstackincubator/agent-skills](https://github.com/callstackincubator/agent-skills) — `react-navigation`, and [expo/skills](https://github.com/expo/skills) — `eas-app-stores` for releases. |
| [`building-supabase-application`](skills/building-supabase-application/) | Build Supabase backends that all have the same structure — folders, names, access closed by default, database and Edge Functions, sign-in settings, tests on every pull request, and releases through GitHub Actions with a `DEPLOYMENT.md` for the manual steps. Requires [supabase/agent-skills](https://github.com/supabase/agent-skills). |
| [`managing-cloudflare-application`](skills/managing-cloudflare-application/) | Put web apps on Cloudflare and keep them there, all with the same structure — the app is set up with Cloudflare's `cf` tool, and GitHub Actions releases it on every merge, after your checks pass. Requires [cloudflare/skills](https://github.com/cloudflare/skills) — `cf-cli`. |
| [`managing-skills`](skills/managing-skills/) | Create, update, and maintain any agent skill so that it is consistent, simple, and straightforward. You bring the content or ask for research; it brings the structure, the wording, and the method. |
| [`syncing-awesome-skills`](skills/syncing-awesome-skills/) | Sync your project repos to the latest skills in this catalog — one subagent per repo copies the updated skills, makes the changes they require, hands complex changes to `delivering-goal` when you choose, and opens a PR. Install globally (`-g`). Invoke explicitly. |

After installation, your agent loads skills from its configured skills directory (for example `.cursor/skills/` or `~/.cursor/skills/`). Invoke a skill by describing the task in natural language; the agent reads `SKILL.md` and follows the linked recipes.

## Complementary skills

These external skill collections pair well with skills in this catalog. Install them with the [skills CLI](https://www.npmjs.com/package/skills):

| Collection | Install | Pairs with |
| --- | --- | --- |
| [antfu/skills](https://github.com/antfu/skills) — `pnpm` | `npx skills add antfu/skills --skill pnpm` | [`managing-monorepo`](skills/managing-monorepo/), [`building-react-web-application`](skills/building-react-web-application/), [`building-react-native-application`](skills/building-react-native-application/) |
| [vercel/turborepo](https://github.com/vercel/turborepo) — `turborepo` | `npx skills add vercel/turborepo --skill turborepo` | [`managing-monorepo`](skills/managing-monorepo/) |
| [supabase/agent-skills](https://github.com/supabase/agent-skills) | `npx skills add supabase/agent-skills` | [`building-supabase-application`](skills/building-supabase-application/) |
| [cloudflare/skills](https://github.com/cloudflare/skills) — `cf-cli` | `npx skills add cloudflare/skills --skill cf-cli` | [`managing-cloudflare-application`](skills/managing-cloudflare-application/) |
| [expo/skills](https://github.com/expo/skills) — `eas-app-stores` | `npx skills add expo/skills --skill eas-app-stores` | [`building-react-native-application`](skills/building-react-native-application/) |
| [callstackincubator/agent-skills](https://github.com/callstackincubator/agent-skills) — `react-navigation` | `npx skills add callstackincubator/agent-skills --skill react-navigation` | [`building-react-native-application`](skills/building-react-native-application/) |
| [expo/skills](https://github.com/expo/skills) — `expo-dev-client` | `npx skills add expo/skills --skill expo-dev-client` | [`building-react-native-application`](skills/building-react-native-application/) |

Examples:

```bash
# pnpm conventions for Vite and Expo projects
npx skills add antfu/skills --skill pnpm

# Turborepo tasks, caching, and filtering for pnpm monorepos
npx skills add vercel/turborepo --skill turborepo

# Supabase development and Postgres best practices
npx skills add supabase/agent-skills

# Cloudflare's own command-line tool, cf
npx skills add cloudflare/skills --skill cf-cli

# Store releases of Expo apps
npx skills add expo/skills --skill eas-app-stores

# React Navigation: stacks, tabs, drawers, headers
npx skills add callstackincubator/agent-skills --skill react-navigation

# Dev-client builds for Expo apps
npx skills add expo/skills --skill expo-dev-client
```

## Contributing

See [`AGENTS.md`](AGENTS.md) — it routes to [`managing-skills`](skills/managing-skills/) for how skills in this catalog are structured and written.
