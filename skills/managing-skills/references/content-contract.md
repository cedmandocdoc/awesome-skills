# Content Contract

## Overview

How to handle what goes into a skill: the user's rules, your own additions, examples, and wording.

## Guidelines

### The user's rules

Every rule the user gives goes in. Ask three things about its form:

| Question | When not |
| --- | --- |
| Is it clear, so that an agent knows what to do? | Ask what is meant. "Our blue is #1a73e8" becomes "Use #1a73e8 for buttons and links" |
| Is it said once? | Keep it in one place |
| Is it in the right place? | Move it, per [structure-contract.md](./structure-contract.md) → **Where things go** |

When two rules contradict each other, or one looks harmful or wrong, say so and let the user decide.

### Your own additions

A rule you add, from research or from what you know, must earn its place:

| Test | Example that fails |
| --- | --- |
| It fits what the skill is for | A rule about logos in a skill for writing emails |
| An agent would do it differently without the rule | "Check your spelling" |
| It has a source: official docs first, then a recognized expert. Link it beside the rule, so that a rule without a link is known to be the user's | "Users prefer blue" |
| Most users of the skill meet it, or missing it does real harm: private data shown, work lost, money spent | A bug in one old version |

When you can't tell whether an agent needs the rule, mark it as unproven in your report. When good sources disagree, show the options and recommend one.

### Examples

An example shows what a rule can't say. Take the first row that fits:

| The agent needs | Give |
| --- | --- |
| Only the rule | No example |
| How a tool works | A link to the section of its official docs |
| Names, and where each part goes | An outline that says it isn't a file to copy |
| Text that breaks when it changes | A whole file in `assets/` to copy, tested first |
| The form of a result | A template in `assets/`, or a short filled sample |

### Wording

- Write one instruction per sentence, as a command.
- Write what can be checked: "Keep the subject under 50 characters", not "Keep the subject short".
- Give the reason when a reader could doubt the rule.
- Say what to do. Add a "don't" only where the wrong way is the obvious one.
- Use the same word for the same thing in every file.
- Leave out praise, background, and text about the document itself.

## Check

- Every rule of the user is in the skill once, or the user agreed to leave it out.
- Every addition of yours has a source and is named in your report.
