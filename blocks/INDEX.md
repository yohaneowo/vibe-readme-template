# Block catalog v0.1

This file is the only catalog. It is the only place where "include when" conditions and caps are written.
Block files under `blocks/` hold snippets and nothing else.

## Global rules

1. Core hooks (hero, badges, quickstart) are always present, with exactly one variant each.
2. Optional blocks: at most 3 per README.
3. A block goes in only when the evidence in its "Include when" column exists in the repository.
4. Images are files committed to the repository, each with alt text. No hotlinked third-party images except badge hosts.
5. An optional snippet replaces the line that holds its `<!-- block:<id> -->` marker. A hook snippet replaces the core lines
   its note names. Every snippet keeps its marker as its first line, so the next composer can find it.
6. Reference definitions at the end of a snippet move to the reference list at the bottom of the README.
   Inside raw HTML attributes reference links do not work, so relative paths are written inline there.
7. Allowed constructs: GFM Markdown, `<div align="center">`, `<picture>`, `<source>` and `<img>` with `width` and `alt`,
   `<details>` and `<summary>`, `<kbd>`, `<sub>`, tables, GitHub alerts, fenced `mermaid`.
   Never `style`, `class`, `id`, `<script>` or `<iframe>`. See [docs/RENDERING.md][rendering] for what is verified.
8. The profile track uses `templates/PROFILE.core.md` and the `profile` pack only. Project blocks do not go into a profile.

## Catalog

| id | Kind | Problem it solves | Include when (evidence) | Cap |
| --- | --- | --- | --- | --- |
| hero | hook | Identity in 5 seconds. Variants: text-only, centered logo with light/dark `<picture>`, wide banner | Logo or banner variant only if that image file exists | 1 image, rendered height <= 200 px; 1 sentence; <= 4 nav links |
| badges | hook | Health at a glance. Presets: library, app/service, research | Each badge needs a live source: a workflow file, a published package, a LICENSE file | <= 4 (profile: <= 6); one row; one style; no static or vanity badges |
| quickstart | hook | First success for a person and for an agent. Variants: single command, per-package-manager `<details>`, Docker, MCP config / agent prompt | MCP or CLI variant only if the repo ships that entry point | <= 3 commands on the human path; 1 visible variant plus <= 2 collapsed |
| demo | optional | Proof of life. Variants: single image, light/dark pair, 2- or 3-up grid, terminal capture | A screenshot, GIF or recording exists in the repo | 1 visible; <= 3 more inside one `<details>`; GIF <= 5 MB |
| features | optional | Scannable capability and maturity table | >= 4 distinct capabilities, or capabilities at different maturity levels | <= 7 rows, <= 3 columns; status is Stable, Beta or Planned; <= 2 Planned rows, each linked to an issue |
| architecture | optional | How the parts fit: one stack line plus one Mermaid diagram or directory map | >= 3 runtime components or packages visible in manifests | 1 diagram, <= 12 nodes; stack <= 6 items as text, not badges |
| compat | optional | What is supported: OS, runtime versions, platforms | The CI matrix or manifest declares more than one target | <= 6 rows; values copied from CI or the manifest |
| callouts | optional | One thing the reader must not miss (preview status, breaking change, security note) and collapsed FAQ | A fact with a source needs to interrupt the reader | <= 2 alerts, never adjacent, never inside another element; <= 3 `<details>` |
| credits | optional | Contributors, acknowledgments, sponsors, citation | >= 3 contributors, a CITATION.cff, a funding file, or upstream work the project builds on | <= 5 acknowledgments, each with a reason; contributors shown as a link, not a hand-written table |
| profile | profile | Profile-track pack: intro, current focus, project cards as a table, contact pills | Only when composing PROFILE.core.md | Whole profile <= 60 lines; no live stat widgets in v0.1 |

`scripts/check.mjs` fails when a row here has no block file or a block file has no row here.

[rendering]: ../docs/RENDERING.md
