# Block catalog v0.1

This file is the catalog and the normative source for "include when" conditions and caps.
`templates/README.core.md`, `agent/COMPOSE.md` and `scripts/check.mjs` repeat some of these numbers; they mirror this file,
and where a copy disagrees, this file wins. `scripts/check.mjs` fails when the copies it can read disagree with its own caps.
Block files under `blocks/` hold snippets and nothing else.

## Global rules

1. Project track: the core hooks (hero, badges, quickstart) are always present, with exactly one variant each.
   The core template's own text counts as the default variant of each hook.
2. Optional blocks: at most 3 per README. A composed README is at most 180 lines.
3. A block goes in only when the evidence in its "Include when" column exists in the repository.
4. Images are files committed to the repository, each with alt text. The one exception is badge images from these
   badge hosts: `img.shields.io`, GitHub workflow badges (`.../actions/workflows/<file>/badge.svg`), `zenodo.org/badge`.
5. A hook snippet replaces the core marker of that hook and the lines the marker names, so exactly one marker per hook remains.
   Chosen optional blocks go where the core's optional-block `slot:` line is, in the order features, architecture, compat,
   callouts; demo and credits replace their own marker lines. Every snippet starts with its marker, so the next composer
   can find it. The markers of blocks that are not used are deleted.
6. Every Markdown link URL is defined once, in the reference list at the bottom of the README; reference definitions at
   the end of a snippet move there. Exceptions: relative paths inside raw HTML attributes, where reference links do not
   work, and URLs inside code blocks.
7. Allowed constructs: GFM Markdown, `<div align="center">`, `<picture>`, `<source>` and `<img>` with `width` and `alt`,
   `<details>` and `<summary>`, `<kbd>`, `<sub>`, tables, GitHub alerts, fenced `mermaid`.
   Never `style`, `class`, `id`, `<script>` or `<iframe>`. See [docs/RENDERING.md][rendering] for what is verified.
8. The profile track uses `templates/PROFILE.core.md` and the `profile` pack only. Project blocks do not go into a profile,
   and rule 1 does not apply to it.

## Catalog

| id | Kind | Problem it solves | Include when (evidence) | Cap |
| --- | --- | --- | --- | --- |
| hero | hook | Identity in 5 seconds. Variants: text-only (the core default), centered logo with light/dark `<picture>`, wide banner | Logo or banner variant only if that image file exists | 1 image, rendered height <= 200 px; 1 sentence; <= 4 nav links |
| badges | hook | Health at a glance. Variants: the core default, library, app/service, research | Each badge needs a live source: a workflow file, a published package, a LICENSE file | <= 4 (profile: <= 6, checked by reading, not by `scripts/check.mjs`); one row; one style; no static or vanity badges |
| quickstart | hook | First success for a person and for an agent. Variants: the core default, single command, per-package-manager `<details>`, Docker, MCP config / agent prompt | MCP or CLI variant only if the repo ships that entry point | <= 3 commands on the human path; 1 visible variant plus <= 2 collapsed |
| demo | optional | Proof of life. Variants: single image, light/dark pair, one image plus a grid in `<details>`, terminal capture | A screenshot, GIF or recording exists in the repo | 1 visible; <= 3 more inside one `<details>`; GIF <= 5 MB |
| features | optional | Scannable capability and maturity table | >= 4 distinct capabilities, or capabilities at different maturity levels | <= 7 rows, <= 3 columns; status is Stable, Beta or Planned; <= 2 Planned rows, each linked to an issue |
| architecture | optional | How the parts fit: one stack line plus one Mermaid diagram or directory map | >= 3 runtime components or packages visible in manifests | 1 diagram, <= 12 nodes; stack <= 6 items as text, not badges |
| compat | optional | What is supported: OS, runtime versions, platforms | The CI matrix or manifest declares more than one target | <= 6 rows or lines; values from CI or the manifest, each with its source; a summary, not the CI matrix cell by cell |
| callouts | optional | One thing the reader must not miss (preview status, breaking change, security note) and collapsed FAQ | A fact with a source needs to interrupt the reader | <= 2 alerts, never adjacent, never inside another element; <= 3 `<details>` |
| credits | optional | Contributors, acknowledgments, sponsors, citation | >= 3 contributors, a CITATION.cff, a funding file, or upstream work the project builds on | <= 5 acknowledgments, each with a reason; contributors shown as a link, not a hand-written table |
| profile | profile | Profile-track pack: intro, current focus, project cards as a table, contact pills | Only when composing PROFILE.core.md | Whole profile <= 60 lines, checked by reading, not by `scripts/check.mjs`; no live stat widgets in v0.1 |

`scripts/check.mjs` fails when a row here has no block file or a block file has no row here, and when the optional ids
in this table differ from the ones it counts against the cap in rule 2.

[rendering]: ../docs/RENDERING.md
