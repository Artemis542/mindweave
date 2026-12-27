"""Validate the portfolio documentation without network access."""
from pathlib import Path
import re

root = Path(__file__).resolve().parents[1]
errors = []
roles = ['engineering-director'] + [r + '-engineer' for r in
                                    'frontend backend qa security performance devops'.split()]
files = ['README.md', 'AGENTS.md'] + ['docs/' + d + '.md' for d in
    'README PROJECT_CONTEXT ARCHITECTURE DECISIONS SECURITY TESTING ROADMAP HANDOFF PROGRESS'.split()]
for role in roles:
    files.append('.agents/skills/' + role + '/SKILL.md')
for name in files:
    path = root / name
    if not path.is_file() or not path.read_text(encoding='utf-8').strip():
        errors.append('Missing or empty: ' + name)
        continue
    body = path.read_text(encoding='utf-8')
    if path.name == 'SKILL.md' and not body.startswith('---\nname: ' + path.parent.name + '\ndescription: '):
        errors.append('Invalid skill header: ' + name)
    for link in re.findall(r'\]\(([^)# ]+)', body):
        if '://' not in link and not (path.parent / link).is_file():
            errors.append(name + ' -> ' + link)
if not errors:
    roadmap = (root / 'docs/ROADMAP.md').read_text(encoding='utf-8')
    items = re.findall(r'^## \[([ x])\] (.*)$', roadmap, re.M)
    if not items or len(items) != roadmap.count('**Critère de sortie**'):
        errors.append('Check roadmap items and acceptance criteria')
    next_item = next((title for done, title in items if done == ' '), None)
    if next_item and next_item not in (root / 'docs/HANDOFF.md').read_text(encoding='utf-8'):
        errors.append('Next milestone differs from HANDOFF')
if errors:
    raise SystemExit('\n'.join(errors))
print('OK: 7 skills, continuity files, links, roadmap and handoff')
