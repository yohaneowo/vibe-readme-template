# Block catalog v0.2

This file is the catalog and the normative source for "include when" conditions and caps.
The template headers, `agent/COMPOSE.md` and `scripts/check.mjs` repeat some of these numbers; they mirror this file,
and where a copy disagrees, this file wins. `scripts/check.mjs` fails when the copies it can read disagree with its own caps.
Block files under `blocks/` hold snippets and nothing else. Ready-made badge URLs are in [docs/BADGE-CATALOG.md][badge-catalog].

## Global rules

1. Two project tracks. Lean: `templates/README.core.md`, hook and optional blocks only; the default.
   Full: `templates/README.full.md` or `templates/README.full-tasks.md`, any block except `profile`; only when the user asks for it.
   The core hooks (hero, badges, quickstart) are always present, with exactly one variant each.
   A template's own text counts as the default variant of each hook and block it contains.
2. Lean caps. Optional blocks: at most 3 per README. A composed README is at most 180 lines. Blocks of kind `full` are not used.
3. Full caps. Full track: at most 6 status badges, 12 built-with badges, 10 non-hook blocks and 300 lines per README.
   Status badges are badge images outside a `built-with` block; badges inside it are counted apart. Non-hook blocks are
   counted by distinct id, so `credits` used twice counts once. One back-to-top link at most per `##` section (by reading).
4. A block goes in only when the evidence in its "Include when" column exists in the repository.
5. Images are files committed to the repository, each with alt text. Exceptions on both tracks, badge hosts: `img.shields.io`,
   GitHub workflow badges (`.../actions/workflows/<file>/badge.svg`), `zenodo.org/badge`. Exceptions on the full track and
   the full profile only, live third-party services that can be unavailable or change without notice:
   `github-stats-extended.vercel.app` (stats and top-language cards), `streak-stats.demolab.com` (streak card),
   `komarev.com/ghpvc` (visitor counter), `contrib.rocks/image` (contributor image), `github.com/<login>.png` (avatars and
   organisation logos), `raw.githubusercontent.com/github/explore/` (skill icons). No other host.
6. A hook snippet replaces the core marker of that hook and the lines the marker names, so exactly one marker per hook remains.
   Lean: chosen optional blocks go where the core's optional-block `slot:` line is, in the order features, architecture, compat,
   callouts; demo and credits replace their own marker lines. Full: blocks sit where the full template puts them. Every snippet
   starts with its marker, so the next composer can find it. The markers of blocks that are not used are deleted.
7. Every Markdown link URL is defined once, in the reference list at the bottom of the README; reference definitions at
   the end of a snippet move there. Exceptions: URLs inside raw HTML attributes, where reference links do not
   work, and URLs inside code blocks.
8. Allowed constructs: GFM Markdown, tables, GitHub alerts, fenced `mermaid`, `geojson` and `topojson`, and these HTML elements:
   `<div>`, `<p>` and `<h3>` with `align`; `<a>` with `href` and `title`; `<img>` with `src`, `alt`, `width`, `height` and `align`;
   `<picture>`, `<source>`, `<details>`, `<summary>`, `<kbd>`, `<sub>`, `<br>`, `<b>`, `<strong>`, `<code>`, `<ol>`, `<ul>`, `<li>`,
   `<table>`, `<tr>`, `<td>` with `align`. Never `style`, `class`, `<script>` or `<iframe>`; never `id`, except
   `<a id="readme-top"></a>` from the `back-to-top` block. See [docs/RENDERING.md][rendering] for what is verified.
9. Profile track: `templates/PROFILE.core.md` (lean: <= 60 lines, <= 6 badges, no live widgets) or, when the user asks for a
   full profile, `templates/PROFILE.full.md` (<= 120 lines, <= 30 badges, <= 4 live widgets). It uses the `profile` pack and,
   on a full profile, the `stats-cards` block; no other project block. Rule 1 does not apply. Checked by reading.
10. Variants per block file: at most 4, except badges 6, callouts 7, credits 7, demo 5, hero 5, profile 14, quickstart 6, stats-cards 6.
11. Wording exceptions on the full track: roadmap items need no issue link each when the section links to the issue list;
    emoji in headings only when the user asks for that style. Everything else in `agent/COMPOSE.md` rule 13 applies.

## Catalog

| id | Kind | Problem it solves | Include when (evidence) | Cap |
| --- | --- | --- | --- | --- |
| hero | hook | Identity in 5 seconds. Variants: text-only (the core default), centered logo with light/dark `<picture>`, wide banner, centered logo and links (full), title only (full) | Logo or banner variant only if that image file exists | 1 image, rendered height <= 200 px; 1 sentence; <= 4 nav links |
| badges | hook | Health at a glance. Variants: the core default, library, app/service, research; full track: project shields, repository statistics, community | Each badge needs a live source: a workflow file, a published package, a LICENSE file, the GitHub repository | <= 4 (profile: <= 6, checked by reading, not by `scripts/check.mjs`); full track <= 6; one row; one style; lean: no static or vanity badges |
| quickstart | hook | First success for a person and for an agent. Variants: the core default, single command, per-package-manager `<details>`, Docker, MCP config / agent prompt; full track: getting started, per-OS install | MCP or CLI variant only if the repo ships that entry point | Lean: <= 3 commands on the human path; 1 visible variant plus <= 2 collapsed. Full: every command has a source |
| demo | optional | Proof of life. Variants: single image, light/dark pair, one image plus a grid in `<details>`, terminal capture, HTML image | A screenshot, GIF or recording exists in the repo | 1 visible; <= 3 more inside one `<details>`; GIF <= 5 MB |
| features | optional | Scannable capability and maturity table | >= 4 distinct capabilities, or capabilities at different maturity levels | <= 7 rows, <= 3 columns; status is Stable, Beta or Planned; <= 2 Planned rows, each linked to an issue |
| architecture | optional | How the parts fit: one stack line plus one Mermaid diagram or directory map | >= 3 runtime components or packages visible in manifests | 1 diagram, <= 12 nodes; stack <= 6 items as text, not badges (badges: `built-with`) |
| compat | optional | What is supported: OS, runtime versions, platforms | The CI matrix or manifest declares more than one target | <= 6 rows or lines; values from CI or the manifest, each with its source; a summary, not the CI matrix cell by cell |
| callouts | optional | One thing the reader must not miss and collapsed content. Variants: preview, breaking change, security, FAQ, tip, important, collapsed section | A fact with a source needs to interrupt the reader | <= 2 alerts, never adjacent, never inside another element; <= 3 `<details>` |
| credits | optional | Contributors, acknowledgments, sponsors, citation. Full track adds: contributor image, avatar table, resource list | >= 3 contributors, a CITATION.cff, a funding file, or upstream work the project builds on | Lean: <= 5 acknowledgments, each with a reason; contributors as a link. Full: <= 10 resources; <= 12 avatars |
| toc | full | Table of contents. Variants: collapsible `<details>` with a nested list, link list | The README has >= 5 `##` sections | 1 per README; one entry per kept heading; nesting one level |
| back-to-top | full | A link back to the top at the end of each section | A `toc` block is used | 1 anchor; <= 1 link per `##` section |
| about | full | What the project is. Variants: screenshot with reasons, blockquote intro | Screenshot variant: the image file exists. Intro: a description in the docs or manifest | 1 image; <= 5 reasons; intro <= 3 lines |
| built-with | full | Major frameworks and libraries as linked badges | Each technology is named in a manifest | <= 12 badges, one style, counted apart from the status row |
| roadmap | full | Planned and finished work as a task list. Variants: checklist with issue link, task checklist | Issues, milestones or a roadmap file in the repo | <= 12 items; nesting one level; the checklist variant links to the issue list |
| contributing | full | How to contribute. Variants: fork steps, fork steps with docs link, invitation | The repo accepts pull requests: CONTRIBUTING.md, a PR template, or the owner says so | 5 steps; invitation only if CONTRIBUTING.md exists |
| contact | full | Who to contact and the project link | The owner supplies the contact details | 1 contact line plus the project link; an email address only if the owner chose to publish it |
| stats-cards | full | GitHub statistics as live images. Variants: stats card, top languages, stats card in HTML, dashboard table, visitor counter, centered visitor counter | The user asks for stats cards; the GitHub user exists | <= 4 live widgets; full track and full profile only |
| map | full | An interactive map from GeoJSON or TopoJSON | A GeoJSON or TopoJSON file in the repo | 1 map; data from that file |
| profile | profile | Profile-track pack: intro, current focus, project cards, contact pills; full profile: the seven iuricode profile styles | Only when composing a profile template | Lean profile <= 60 lines, no live widgets; full profile: rule 9; checked by reading, not by `scripts/check.mjs` |

`scripts/check.mjs` fails when a row here has no block file or a block file has no row here, when the optional or full ids
in this table differ from the ones it knows, and when rule 10 differs from its variant caps.

[badge-catalog]: ../docs/BADGE-CATALOG.md
[rendering]: ../docs/RENDERING.md
