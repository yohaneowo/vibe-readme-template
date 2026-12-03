# README, AGENTS.md and llms.txt: boundary contract v0.1

Each fact about a project has one home. This table says which file owns it.

| | README.md | AGENTS.md | llms.txt |
| --- | --- | --- | --- |
| Reader | A person arriving at the repo; an agent deciding whether the repo is relevant | A coding agent working inside the repo | An agent using the project's published docs site |
| Owns | Identity, proof of life, quickstart, one usage example, status, link map | Full setup, build and test commands, conventions, invariants, off-limits areas, PR rules | A curated index of links to Markdown doc pages |
| Must not contain | Build internals, code style, test matrices, agent rules | Marketing copy, screenshots, anything a person needs to evaluate the project | Rules for contributors; anything not published on the site |
| How it is found | GitHub shows it from .github/, root or docs/ | Root file; nested files, nearest wins. Codex: root to cwd, 32 KiB default cap. Claude Code: see the bridge rule | By URL on the website. Not assumed to be read from a repo |
| Required | Yes | Yes, once the project has rules worth writing | No. Only when a docs site exists; it lives with the site |
| Size discipline | <= 180 lines on the lean track, <= 300 on the full track (blocks/INDEX.md) | Under the 32 KiB Codex default; split into nested files past that | Links, not content |

## Rules

1. One permitted overlap: README.md may repeat quickstart commands from AGENTS.md, three at most. Nothing else is copied.
2. Bridge rule: if CLAUDE.md exists, its first line is `@AGENTS.md` and the rest holds only Claude-specific additions.
   A CLAUDE.md that neither imports nor repeats AGENTS.md makes Claude Code skip AGENTS.md by default.
3. Link, never copy. A lean README reaches the other files through its "Where things live" table. A full-track README
   (blocks/INDEX.md rule 1) has no such table: it links each file where a section names it, such as CONTRIBUTING.md under
   Contributing and the licence file under License.

Sources for the discovery rules in the "How it is found" row are listed in [docs/RENDERING.md][rendering].

[rendering]: ../docs/RENDERING.md
