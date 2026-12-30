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

# Install a skill and a required skill dependency
npx skills add cedmandocdoc/awesome-skills --skill composing-react-native-application --skill managing-monorepo

# Install to Cursor globally, non-interactive
npx skills add cedmandocdoc/awesome-skills -g -a cursor -y

# Try a skill without installing (pipes a prompt to your agent)
npx skills use cedmandocdoc/awesome-skills@delivering-goal --agent cursor
```

Source formats also work: full GitHub URL, a path to a single skill, or a local clone (`npx skills add ./awesome-skills`). See the [skills package README](https://www.npmjs.com/package/skills) for the full CLI reference.

## Available skills

| Skill | What it does |
| --- | --- |
| [`managing-context-sessions`](skills/managing-context-sessions/) | Carry focused context for one piece of work across agent sessions — create, continue, update, and close a session file that declares what is agreed, ruled out, and open, with pointers to where each part lives. Invoke explicitly. |
| [`delivering-goal`](skills/delivering-goal/) | Deliver a goal that is too big for one chat until it is really done — phases you confirm, a fresh agent for each one with a commit per task, findings passed on, and a final check by an agent that didn't build it. Stop at any moment and continue in a new chat. Goals live in `~/.awesome-skills/`, never in the repository. Invoke explicitly. |
| [`managing-monorepo`](skills/managing-monorepo/) | TypeScript pnpm + Turborepo workspace: `apps/` vs `packages/`, imports (`exports`, `workspace:*`), and package runners (`<dir>:<script>`). |
| [`building-mvp`](skills/building-mvp/) | Take an app idea to a deployed MVP with few prompts — settle the idea, install the stage skills, answer every setup question up front, probe each credential one at a time, then deliver from specs to production on Vite + React, Cloudflare Workers, and Supabase. Invoke explicitly. |
| [`building-idea`](skills/building-idea/) | Build out an app or feature idea through a steered conversation — asks, suggests, or looks up one decision per turn from problem to MVP scope, flows, data, and stack. Invoke explicitly. |
| [`consulting-experts`](skills/consulting-experts/) | Assemble the experts any goal needs — declare the goal, the output, and the team, confirm them, run the team, and deliver the output in the form and place you asked for. Invoke explicitly. |
| [`building-product-specifications`](skills/building-product-specifications/) | Settle the product decisions that are costly to change before building — one table of open decisions with recommended answers, then short specs: a PRD (constraints, key entities, roles, business rules, journeys, features in build order), an FRD per feature (requirements, access, statuses, screens), and a TRD (stack, data, external services, environments). Docs only. Invoke explicitly. |
| [`building-better-applications`](skills/building-better-applications/) | Proven patterns for how an application works, on the screen and behind it, on any stack — loading data, errors, navigation, page layout, lists, search, forms, saving, sign-in, access, payments, notices, background work, files, first use, and more. No code; use it to specify, design, build, or review. |
| [`building-design`](skills/building-design/) | Build and amend runnable designs: a DESIGN.md with motion, voice, implementation rules, and decisions, plus HTML/CSS/JS component and page previews with switchable states, spec files, and final copy. |
| [`building-walkthroughs`](skills/building-walkthroughs/) | Build and maintain hands-on walkthroughs of a whole app — one guide per task with exact steps and expected results, grouped by area and chained into journeys, every screen covered or listed as a gap — shown on a full-screen map viewer. Invoke explicitly. |
| [`building-tests`](skills/building-tests/) | Build and run committed tests from user expectations — segments (one actor, one surface, state to state), journeys chained across actors and surfaces, and route-wide properties — Markdown definitions with one implementation per surface, run by a bundled runner. Invoke explicitly. |
| [`building-react-web-application`](skills/building-react-web-application/) | Make every Vite + React app come out with the same structure, by settling the choices the official docs leave open — folders, names, shared code, pages, data, forms, errors, UI parts, styling, and tests, on one fixed stack (TypeScript, TanStack Router, Query, and Form, Zod, Base UI, Tailwind CSS 4, Zustand). |
| [`building-react-native-application`](skills/building-react-native-application/) | Make every Expo app, and its release to the App Store and Google Play, come out with the same structure, by settling the choices the official docs leave open — folders, names, shared code, screens, links, data, forms, errors, UI parts, styling, tests, and releases, on one fixed stack (TypeScript, React Navigation, TanStack Query and Form, Zod, `@rn-primitives`, NativeWind, Zustand). |
| [`composing-react-native-application`](skills/composing-react-native-application/) | Extends one Expo core app into product variants through declared slots. Requires [`managing-monorepo`](https://github.com/cedmandocdoc/awesome-skills/tree/main/skills/managing-monorepo). |
| [`building-supabase-application`](skills/building-supabase-application/) | Build Supabase backends that all have the same structure — folders, names, access closed by default, database and Edge Functions, sign-in settings, tests on every pull request, and releases through GitHub Actions with a `DEPLOYMENT.md` for the manual steps. Requires [supabase/agent-skills](https://github.com/supabase/agent-skills). |
| [`deploying-cloudflare-web-application`](skills/deploying-cloudflare-web-application/) | Deploy web apps to Cloudflare Workers through GitHub Actions — discovery, `wrangler.toml`, the deploy workflow, and a deploy-only CI token beside the local `wrangler login`. |
| [`deploying-supabase-application`](skills/deploying-supabase-application/) | Deploy Supabase through GitHub Actions — validate migrations and Edge Functions, the deploy workflow, a project-scoped CI token, and Auth settings from `config.toml`. |
| [`deploying-expo-native-application`](skills/deploying-expo-native-application/) | Deploy Expo iOS/Android apps through GitHub Actions and EAS — `eas.json`, signing and store credentials without an Apple sign-in, TestFlight and Play submissions, and a `DEPLOYMENT.md` of the store steps the user still owns. |
| [`finding-idea`](skills/finding-idea/) | Find the software system a trade needs from real problems — collect the trade's own words from public pages, check every quote against its saved page, admit a problem only with enough quotes, size the market, rank the problems, and turn the top ones into systems (the loop, the core record, the modules, the wedge, the hero flow). Invoke explicitly. |
| [`shaping-product`](skills/shaping-product/) | Shape the right product for a system before any mockup — benchmark the best software of its kind, design a core view that isn't a list of cards, map the system and its hero flow, and give it an identity, with three directions to pick from by looking. Invoke explicitly. |
| [`building-mockup`](skills/building-mockup/) | Mock up one app's or website's hero flow under `mockup/` (one per root) in the form its users do it on — a phone app (390×844 screens), a desktop web app (1440×900 in a browser frame), or a website (responsive pages) — static HTML screens with sample data, a `flow.md` and a compact `design.md`, or a shaped product's design followed and checked. Invoke explicitly. |
| [`building-promotion`](skills/building-promotion/) | Make promotion videos for any product (an app, a website, a physical product, a service) under `promotions/`, driven through HyperFrames as written: it studies the product from the hard copies you give (code, screenshots, photos, your words) into one study sheet, asks once for what's missing (never fetching or making a resource), and copies them into a kit, a software UI as code; your request (words, your own storyboard, a reference video) becomes a direction of set, lean and open slots; while the idea is open, artist subagents each build a concept trailer from a random HyperFrames seed and you work a versioned pitch board, or with story, look and motion set you approve a HyperFrames storyboard; the film is grown in HyperFrames with its own check and review, you as the judge. Invoke explicitly. |
| [`posting-facebook-page`](skills/posting-facebook-page/) | Post finished content to a Facebook Page through the Meta Graph API with the Page's own permanent token — a Reel, photos, or a text or link post, now or scheduled up to 29 days ahead, each approved by you; list, check and cancel scheduled posts. Invoke explicitly. |
| [`managing-skills`](skills/managing-skills/) | Create, update, and maintain any agent skill so that it is consistent, simple, and straightforward. You bring the content or ask for research; it brings the structure, the wording, and the method. |
| [`syncing-awesome-skills`](skills/syncing-awesome-skills/) | Sync your project repos to the latest skills in this catalog — one subagent per repo copies the updated skills, makes the changes they require, hands complex changes to `delivering-goal` when you choose, and opens a PR. Install globally (`-g`). Invoke explicitly. |

After installation, your agent loads skills from its configured skills directory (for example `.cursor/skills/` or `~/.cursor/skills/`). Invoke a skill by describing the task in natural language; the agent reads `SKILL.md` and follows the linked recipes.

## Complementary skills

These external skill collections pair well with skills in this catalog. Most install with the [skills CLI](https://www.npmjs.com/package/skills); HyperFrames uses its own CLI:

| Collection | Install | Pairs with |
| --- | --- | --- |
| [antfu/skills](https://github.com/antfu/skills) — `pnpm` | `npx skills add antfu/skills --skill pnpm` | [`managing-monorepo`](skills/managing-monorepo/), [`building-react-web-application`](skills/building-react-web-application/), [`building-react-native-application`](skills/building-react-native-application/) |
| [vercel/turborepo](https://github.com/vercel/turborepo) — `turborepo` | `npx skills add vercel/turborepo --skill turborepo` | [`managing-monorepo`](skills/managing-monorepo/), [`composing-react-native-application`](skills/composing-react-native-application/) |
| [supabase/agent-skills](https://github.com/supabase/agent-skills) | `npx skills add supabase/agent-skills` | [`building-supabase-application`](skills/building-supabase-application/), [`deploying-supabase-application`](skills/deploying-supabase-application/) |
| [expo/skills](https://github.com/expo/skills) — `expo-dev-client` | `npx skills add expo/skills --skill expo-dev-client` | [`building-react-native-application`](skills/building-react-native-application/), [`composing-react-native-application`](skills/composing-react-native-application/) |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) — `hyperframes`, `hyperframes-registry`, `media-use` | `npx hyperframes skills update` (installs user-level, never into a project) | [`building-promotion`](skills/building-promotion/) |
| [elevenlabs/skills](https://github.com/elevenlabs/skills) — `text-to-speech`, `setup-api-key` | `npx skills add elevenlabs/skills --skill text-to-speech --skill setup-api-key` | [`building-promotion`](skills/building-promotion/) |

Examples:

```bash
# pnpm conventions for Vite and Expo projects
npx skills add antfu/skills --skill pnpm

# Turborepo tasks, caching, and filtering for pnpm monorepos
npx skills add vercel/turborepo --skill turborepo

# Supabase development and Postgres best practices
npx skills add supabase/agent-skills

# Dev-client builds for Expo apps
npx skills add expo/skills --skill expo-dev-client

# HyperFrames videos and media for marketing promotions
npx hyperframes skills update

# ElevenLabs voiceover for marketing promotions
npx skills add elevenlabs/skills --skill text-to-speech --skill setup-api-key
```

## Contributing

See [`AGENTS.md`](AGENTS.md) — it routes to [`managing-skills`](skills/managing-skills/) for how skills in this catalog are structured and written.
