# Starting Agents

## Overview

Use when work from this chat goes to background agents. Each one comes out running in its folder, in the user's list.

## Guidelines

### 1. List the agents

Write one line for each agent:

| Part | Rule |
| --- | --- |
| Folder | Required, exactly one. Several agents may share a folder. Work that spans two folders is two agents |
| Task | Left out when the user wants an agent that waits for them |
| Name | `<folder name>: <2 to 4 words for the work>`. Make it yourself; don't ask the user for one |

Agents that share a folder without git edit the same files. Give each its own files, or its own folder.

### 2. Get a yes

| When | Do |
| --- | --- |
| The user already agreed to these agents and folders, and now says to start | Start right away |
| The number, a folder, or a task is your own choice | Show the list, and wait for a yes |

### 3. Write the brief

A new agent sees nothing of this chat. Put in its task:

- what to build or change, and what is done when it is finished
- each decision from this chat that touches its work, with names, paths, and versions written out
- what another agent does, when their work meets, and who owns which files
- what it must not do without the user, such as publish or push, when the user set such a limit

### 4. Start them

Make the missing folders. Then run this for each agent, with the brief between the two `BRIEF` lines:

```bash
cd '<folder>' && claude --bg -n '<name>' -- "$(cat <<'BRIEF'
<task>
BRIEF
)"
```

For an agent that waits for the user, run `cd '<folder>' && claude --bg -n '<name>'`.

| When | Instead |
| --- | --- |
| It answers `Workspace not trusted` | Ask the user to run `claude` in that folder once and accept. Trust is theirs to give: never change a setting for it. Start the others meanwhile |
| The user names a model for the agents | Add `--model <name>` before `--` |

### 5. Report

Tell the user the name and folder of each agent that started, and the reason for each that didn't. Don't wait for the agents to finish.

## Check

- `claude agents --json` lists every agent of the list, with its folder as `cwd`.
- Each brief makes sense to someone who never saw this chat.
