#!/usr/bin/env python3
"""Check one skill against references/structure-contract.md and count what each task reads.

Usage: python3 check-skill.py <path to the skill folder>
Exits 1 when there is an error.
"""

import re
import sys
from pathlib import Path

NAME = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
LINK = re.compile(r"\[[^\]]*\]\(([^)\s]+)\)")
SKILL_SECTIONS = ["Setup", "Workflow", "Recipes"]
FILE_SECTIONS = ["Overview", "Prerequisites", "Guidelines", "Examples", "Check"]
REQUIRED = {"Overview", "Guidelines", "Check"}


def prose(text):
    """Lines outside code blocks, without inline code."""
    fenced = False
    for line in text.splitlines():
        if line.lstrip().startswith("```"):
            fenced = not fenced
        elif not fenced:
            yield re.sub(r"`[^`\[\]]*`", "", line)


def sections(text):
    return [line[3:].strip() for line in prose(text) if line.startswith("## ")]


def local_links(path, text):
    for target in LINK.findall("\n".join(prose(text))):
        if not re.match(r"^([a-z][a-z0-9+.-]*:|#)", target):
            yield target, (path.parent / target.split("#")[0]).resolve()


def words(path):
    return len(path.read_text().split())


def check(skill):
    errors = []
    main = skill / "SKILL.md"
    if not main.is_file():
        return [f"{skill}: no SKILL.md"], []
    text = main.read_text()

    head = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    fields = dict(re.findall(r"^([\w-]+):[ \t]*(.*)$", head.group(1), re.M)) if head else {}
    name = fields.get("name", "").strip("\"' ")
    if name != skill.name:
        errors.append(f"SKILL.md: name '{name}' differs from folder '{skill.name}'")
    if not NAME.match(name) or len(name) > 64:
        errors.append("SKILL.md: name must be lowercase with hyphens, at most 64 characters")
    if not 0 < len(fields.get("description", "")) <= 1024:
        errors.append("SKILL.md: description must have 1 to 1,024 characters")

    found = sections(text)
    if found not in (SKILL_SECTIONS, SKILL_SECTIONS[1:]):
        errors.append(f"SKILL.md: sections are {found}, expected {SKILL_SECTIONS}, Setup optional")

    files = [main, *sorted((skill / "references").glob("*.md"))]
    linked = {}
    for path in files:
        content = path.read_text()
        label = path.relative_to(skill)
        for target, resolved in local_links(path, content):
            if skill not in resolved.parents:
                errors.append(f"{label}: link leaves the skill: {target}")
            elif not resolved.exists():
                errors.append(f"{label}: broken link: {target}")
            linked.setdefault(path, set()).add(resolved)
        if path == main:
            continue
        if not NAME.match(path.stem):
            errors.append(f"{label}: filename must be lowercase with hyphens")
        title = next((l[2:].strip() for l in prose(content) if l.startswith("# ")), "")
        if title.lower().replace(" ", "-") != path.stem:
            errors.append(f"{label}: title '{title}' differs from the filename")
        found = sections(content)
        if found != [s for s in FILE_SECTIONS if s in found]:
            errors.append(f"{label}: sections are {found}, expected this order: {FILE_SECTIONS}")
        if REQUIRED - set(found):
            errors.append(f"{label}: missing {sorted(REQUIRED - set(found))}")

    reached, queue = set(), [main]
    while queue:
        path = queue.pop()
        if path not in reached:
            reached.add(path)
            queue.extend(linked.get(path, ()))
    errors += [f"{p.relative_to(skill)}: no file links to it" for p in files if p not in reached]

    used = set().union(*linked.values()) if linked else set()
    assets = [p for p in (skill / "assets").rglob("*") if p.is_file()]
    errors += [f"{p.relative_to(skill)}: no file links to it" for p in assets
               if p not in used and not used & set(p.parents)]

    before, _, recipes = text.partition("\n## Recipes")
    always = {p for _, p in local_links(main, before.partition("\n## Workflow")[2]) if p.is_file()}
    loads = []
    for row in recipes.splitlines():
        cells = [c.strip() for c in row.strip().strip("|").split("|")]
        read = {p for _, p in local_links(main, row) if p.is_file()}
        if len(cells) == 3 and read:
            loads.append((cells[0], sum(map(words, {main} | always | read))))
    return errors, loads


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    problems, tasks = check(Path(sys.argv[1]).resolve())
    print("\n".join(problems) or "No errors")
    for task, count in tasks:
        print(f"{task}: reads {count} words")
    sys.exit(1 if problems else 0)
