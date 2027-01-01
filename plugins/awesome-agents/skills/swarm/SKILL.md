---
name: swarm
description: Starts real background agents for work planned in the chat, each in its own folder with a full brief, so that the user can see and open every one. Use when the user asks for background agents, a swarm, several agents at once, or one agent for each app, folder, or part of a plan, and when they say "do it" or "start them" after planning such work. Use it instead of subagents, which the user can't open.
metadata:
  version: "1.0.0"
  internal: true
---

# Swarm

## Workflow

1. **Recipe** — match one **Recipes** row; open every file in its Read column.

- Start each agent with `claude --bg`. Never use the Agent tool for them: a subagent lives inside this chat, and the user can't see it in their list or talk to it.

## Recipes

| Task | Example phrasing | Read |
| --- | --- | --- |
| Start agents | "Do it, one agent for each app", "Start 3 background agents in my-shop", "Split this plan across agents" | [starting-agents.md](references/starting-agents.md) |
