# awesome-agents

See all your background agents beside the chat, switch between them with one click, and start new ones by command or from a plan you made with Claude. It builds on Claude Code's own background agents.

## Install

In Claude Code:

```
/plugin install awesome-agents --marketplace cedmandocdoc/awesome-skills
```

Start `claude` in any folder. The sidebar opens by itself in a window of at least 144 columns.

## Use

Type `/awesome` to see all of it.

| You want to | Do this |
| --- | --- |
| See your agents | Look at the sidebar. Closed it? Type `/awesome-agents-show`. |
| Open one | Click it. Press `ctrl+z` to go back to your chat. |
| Start one | `/awesome-agents-new fix the login in my-shop` |
| Start several | `/awesome-agents-new 3 agents in my-shop`, or `/awesome-agents-new create a todo app and a notes app` |
| Start them from a plan | Plan it with Claude in the chat, then say "do it, with background agents". |
| Finish one | `/awesome-agents-done` in it, or `/awesome-agents-done <name>` from any chat. The chat is kept. |
| Bring a finished one back | `/resume` in its project |

An agent always has one folder. Several agents can share a folder, and a task is optional: without one the agent waits for you.

### The command

`/awesome-agents-new` works at once, even while Claude is busy in the chat. A small model (Haiku) reads your sentence, and picks from the folders you have used Claude Code in and the git projects around them. It asks you when the project isn't clear, and shows you the list before it starts more than one. The agents run on your normal model.

Claude Code asks you to trust each project once before an agent can start in it. The question appears by itself, except in a chat that is a background agent: there you get the command to run.

### The skill

`swarm` tells Claude how to start the agents that you planned together, and what to write in each one's brief. Claude picks it up by itself. To be sure, type `/awesome-agents:swarm`.

## What the sidebar shows

It only shows things and switches. What changes an agent is a command.

- Your plan's usage.
- Each agent: needs you, failed, finished, working or ready, with the one-line summary that Claude Code keeps of it.
- **This chat:** the project, branch, changes, context and usage of the chat on screen.
- **Shared tools:** who uses the emulator, simulator, Docker, Chrome or the Mac screen. This is read from the commands that agents run. It doesn't stop two agents from using the same one.

## Let an agent report more

Any agent, skill or script may write `~/.agents/status/<session id>.json`. Every field is optional:

```json
{
  "updatedAt": "2027-01-01T13:05:00Z",
  "progress": { "done": 4, "total": 9, "unit": "steps" },
  "uses": [{ "resource": "Android emulator", "state": "waiting" }]
}
```

The session id is in `CLAUDE_CODE_SESSION_ID`. The sidebar shows the text and never runs it.

## Privacy

All of it is read on your computer. `/awesome-agents-new` sends your request and the paths of your project folders to Claude, through your own account.

## Develop

```bash
claude plugin validate plugins/awesome-agents
claude plugin test plugins/awesome-agents
```
