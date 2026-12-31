#!/usr/bin/env python3
"""Check skills against the structure of managing-skills and the catalog rules in AGENTS.md.

Usage: python3 scripts/lint-skills.py [skill-name ...]
Exits 1 when there is an error.
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKILLS = ROOT / "skills"
sys.path.insert(0, str(SKILLS / "managing-skills" / "scripts"))
sys.dont_write_bytecode = True
check_structure = __import__("check-skill").check


def check_catalog(skill, names, readme):
    if not re.search(r'^  version: "\d+\.\d+\.\d+"$', (skill / "SKILL.md").read_text(), re.M):
        yield "SKILL.md: metadata.version must look like \"1.0.0\""
    if readme.count(f"\n| [`{skill.name}`](skills/{skill.name}/) |") != 1:
        yield "README.md: needs one row for this skill"
    others = re.compile(r"(?<![\w-])(" + "|".join(sorted(names - {skill.name})) + r")(?![\w-])")
    for path in sorted(skill.rglob("*.md")):
        for other in sorted(set(others.findall(path.read_text()))):
            yield f"{path.relative_to(skill)}: names another skill of this catalog: {other}"


def main(chosen):
    names = {p.name for p in SKILLS.iterdir() if p.is_dir()}
    readme = (ROOT / "README.md").read_text()
    failed = False
    for name in chosen or sorted(names):
        skill = SKILLS / name
        errors, _ = check_structure(skill)
        if (skill / "SKILL.md").is_file():
            errors += check_catalog(skill, names, readme)
        for error in errors:
            print(f"{name}: {error}")
        failed = failed or bool(errors)
    print(f"{len(chosen or names)} skills checked, {'errors found' if failed else 'no errors'}")
    return failed


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
