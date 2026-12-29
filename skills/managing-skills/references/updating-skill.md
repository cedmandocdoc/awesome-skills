# Updating Skill

## Overview

Use when a skill needs a new rule, failed at something, or must become simpler. The smallest change that does it comes out.

## Guidelines

### 1. Read

Read `SKILL.md` and the files the request touches. To simplify or restructure, read the whole skill and list every rule in it.

### 2. Find the cause

For a failure, first ask or find out whether the skill was loaded. Then:

| Cause | Change |
| --- | --- |
| There is no rule | Add it |
| The rule is unclear or wrong | Rewrite it |
| The skill wasn't loaded | Name the missing words in the `description` |
| The skill was loaded, but not the file | Fix the **Recipes** row |
| The rule was read but not followed | Add a test to **Check** that finds the mistake in the result. When there is one, remove what hides the rule |

### 3. Change

Put new content through [content-contract.md](./content-contract.md), and place it per [structure-contract.md](./structure-contract.md). When the change adds a topic, show the topic and its file first, and wait for approval.

To simplify, look for these:

| Found | Change |
| --- | --- |
| Two rows, files, or recipes that say or open the same | Merge them |
| A table whose rows hardly differ | One sentence |
| A **Check** that only repeats a rule | A test, or nothing |
| Text that changes nothing an agent does | Remove it |

Then read each changed file from the top, as a new reader. Merge what is now said twice.

### 4. Show

Run the **Check** of both contracts, raise the version, and report what was added, reworded, moved, and removed, with the words before and after. Ask before you remove a rule.

## Check

- Follow the failed request from the `description` to the rule: every step is there, and a test would now find the mistake.
- After simplifying, every rule on your list is in the skill, or the user agreed to remove it.
