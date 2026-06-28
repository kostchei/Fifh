# FifEd Wiki

This vault is a Markdown-first rules workspace for FifEd.

Open this folder in Obsidian as a vault:

```text
outputs/FifEd-Wiki
```

## Structure

- `Combat/` contains player-readable combat rules.
- `Classes/` contains class rules and class-specific links.
- `Skills/` contains skill and knowledge-domain rules.
- `Data/` contains machine-readable rules data for tools, scripts, and databases.
- `Templates/` contains reusable Obsidian note templates.

## Critical Hit Workflow

Use [Combat/Critical-Hits.md](Combat/Critical-Hits.md) as the readable rules page.

Use [Data/criticals.yml](Data/criticals.yml) as the canonical editable data.

Use [Data/criticals.schema.json](Data/criticals.schema.json) to validate the structured shape.

Use [Data/criticals_seed.sql](Data/criticals_seed.sql) as the first database seed.

## Class Progression Workflow

Use [Classes/Class Progression.md](Classes/Class%20Progression.md) as the shared readable rules page for XP advancement, class math, class ability gain, and 2d6 level-up roll odds.

Use [Classes/Magic-User.md](Classes/Magic-User.md) for Magic-User-specific hit points, spellcasting risk, and saving throw affinities.

Use [Classes/Cleric Design Notes.md](Classes/Cleric%20Design%20Notes.md) for Cleric advancement-table probability and allocation notes.

Use [Data/classes.yml](Data/classes.yml) as the canonical editable class data.

Use [Data/classes.schema.json](Data/classes.schema.json) to validate the structured shape.

Use [Data/classes.json](Data/classes.json) as a browser-friendly export for future character sheet UI work.

## Skills Workflow

Use [Skills/Skill-System.md](Skills/Skill-System.md) as the readable general skills page.

Use [Skills/Knowledge-Domains.md](Skills/Knowledge-Domains.md) for Knowledge domains and subdomains.

Use [Data/skills.yml](Data/skills.yml) as the canonical editable skills data.

Use [Data/skills.schema.json](Data/skills.schema.json) to validate the structured shape.

Use [Data/skills.json](Data/skills.json) as a browser-friendly export for future character sheet UI work.

## Publishing with MkDocs

The vault publishes as a [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/) site. Config lives in `.mkdocs/` (hidden from Obsidian and from the published site), and the vault root is the docs source — what you write in Obsidian is what gets published.

First time only, install the tooling:

```bash
pip install -r .mkdocs/requirements.txt
```

Then, from the vault root:

```bash
mkdocs serve -f .mkdocs/mkdocs.yml        # live preview at http://127.0.0.1:8000
mkdocs build -f .mkdocs/mkdocs.yml        # one-off build into ..\FifEd-Wiki-site
mkdocs gh-deploy -f .mkdocs/mkdocs.yml    # publish to GitHub Pages
```

Build output goes to `D:\Code\FifEd-Wiki-site` (a sibling of this vault, so Obsidian never indexes it).

### What publishes and what stays private

The split is physical, not a per-page flag. Anything in these locations is structurally excluded from the public site (`exclude_docs` in `.mkdocs/mkdocs.yml`):

- `DM/` — secrets, monster stats, behind-the-screen rulings. Write freely; it can never publish.
- `Templates/` — note scaffolding.
- `Data/` — machine-readable rules (`.yml`/`.json`/`.sql`). Kept out of the public site, so links to data files (e.g. from Critical-Hits) resolve only inside the vault, by design.
- `README.md` — this file.

Everything else (Combat, Classes, Skills, and `index.md` as the home page) publishes.

## Obsidian Links

Obsidian links use double brackets:

```markdown
See also [[Death-and-Dying]] and [[Weapon Damage Types]].
```

Useful starting pages:

- [[Critical-Hits]]
- [[Initiative]]
- [[Death-and-Dying]]
- [[Skill-System]]
- [[Knowledge-Domains]]
