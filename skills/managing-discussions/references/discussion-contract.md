# Discussion Contract

## Overview

Where a discussion lives, what its files mean, how to read the user's answers, and when to save.

## Guidelines

### Folders

```text
~/.awesome-skills/managing-discussions/
  -Users-you-Developer-web/      — one folder per project, named after its path
    pricing/                     — one discussion, with a short name
      discussion.md              — always read: the goal, where we are, every point in a line
      topics/
        yearly-plan.md           — the details of one topic, read when it comes up
      files/                     — things made on the way: research, samples, pictures
```

This prints the project's folder name. Subfolders and worktrees of a repository share one; outside a repository it is the current folder:

```bash
dir=$(git rev-parse --path-format=absolute --git-common-dir 2>/dev/null) && dir=$(dirname "$dir") || dir=$PWD; echo "$dir" | tr '/ ' '-'
```

A discussion starts with `discussion.md` alone and grows when it needs to:

| When | Do |
| --- | --- |
| A point needs more than its line | Put the details in `topics/<topic>.md`, and link it from the line |
| Nothing in a topic is open or proposed, and the discussion has moved on | Move its points to the topic file too. One line with the outcome and the link stays |
| Something is made only for this discussion | Put it in `files/`, and list it under **Files** |
| Something is made for the project | Leave it in the project, and list its path under **Files** |

### Points

A point is one thing to settle. It has one state:

| State | Means |
| --- | --- |
| Agreed | The user said yes |
| Proposed | The agent's idea, not answered yet |
| Open | A question nobody has settled |
| Dropped | Turned down, or replaced. It stays with the reason, so that it doesn't come back as a new idea |

- A point and its state stand in one place only. A topic file adds details to a point and doesn't repeat its state.
- A point that depends on another one ends with "Hangs on: <name>". Agents often miss that [one change makes other things invalid](https://arxiv.org/html/2605.06527).

### Reading the user

| Rule | Example |
| --- | --- |
| Only the user can agree | Your own idea stays proposed, however good it is |
| Silence isn't a yes | Three questions, two answers: the third stays open |
| A yes covers only what was asked | "Ok" to the name isn't "ok" to the content |
| "Maybe" isn't a yes | "I could still be wrong about this" is open |
| The newest word wins | The old point is dropped, with the reason |
| A change reopens what hangs on it | Look for its name after "Hangs on" in all files. Those points become open, and only the user settles them again |
| When you can't tell what was meant, ask | Don't save a guess |

### Saving

| When | Do |
| --- | --- |
| The user settles, changes, or drops something | Save in the same turn, without asking |
| A question or idea comes up that is worth keeping | Save it as open or proposed |
| The user only thinks out loud or asks something | Save nothing |
| The user stops, or changes to other work | Go through the chat from its first message, and save what was missed |

- Edit only what changed. Files that are rewritten in full each time [lose details](https://arxiv.org/html/2510.04618v2).
- Keep **Where we are** true with every save.
- Tell the user in a line, starting with "Saved:", what changed and what is open again. A missing line shows them that a save was missed.
- Keep the user's corrections and reasons in their own words. Keep numbers, names, and links exact.
- Leave out how the chat went, and [never write down](https://github.com/mattpocock/skills/blob/main/skills/productivity/handoff/SKILL.md) passwords or keys.

## Examples

The user planned a trip to Kyoto, with a hotel near Gion. Now they say: "let's do Osaka instead, Kyoto is too crowded in April".

```markdown
### Trip

- Dropped · **Kyoto**: "too crowded in April"
- Agreed · **Place**: Osaka
- Open · **Hotel**: which area? Was near Gion. Hangs on: Place
```

The answer ends with: "Saved: Osaka agreed, Kyoto dropped. The hotel is open again, because it was near Gion."

## Check

- Someone who never saw the chat can tell from `discussion.md` what the user wants, what they agreed to, and what is still open.
- For every agreed point, the chat holds the user's yes.
- No two points contradict each other, unless one is dropped.
- `git status` in the project shows no discussion files.
