# Block catalog v0.3

This file is the catalog and the normative source for "include when" conditions and caps.
The template headers, `agent/COMPOSE.md` and `scripts/check.mjs` repeat some of these numbers; they mirror this file,
and where a copy disagrees, this file wins. `scripts/check.mjs` fails when the copies it can read disagree with its own caps.
Block files under `blocks/` hold snippets and nothing else. Ready-made badge URLs are in [docs/BADGE-CATALOG.md][badge-catalog].

## Global rules

1. Two project tracks. Lean: `templates/README.core.md`, hook and optional blocks only; the default.
   Full: `templates/README.full.md` or `templates/README.full-tasks.md`, any block except `profile`; only when the user asks for it.
   The core hooks (hero, badges, quickstart) are always present, with exactly one variant each.
   A template's own text counts as the default variant of each hook and block it contains, and of its own sections (Usage, License).
2. Lean caps. Optional blocks: at most 3 per README. A composed README is at most 180 lines. Blocks of kind `full` are not used.
3. Full caps. Full track: at most 6 status badges, 12 built-with badges, 10 non-hook blocks and 300 lines per README.
   Status badges are badge images outside a `built-with` block; badges inside it are counted apart. Non-hook blocks are
   counted by distinct id, so `credits` used twice counts once. Back-to-top links: at most one per `##` section, plus one at
   the end of a `built-with` subsection, as the othneildrew layout has under About The Project.
4. A block goes in only when the evidence in its "Include when" column exists in the repository.
5. Images are files committed to the repository, each with alt text. Exceptions on both tracks, badge hosts: `img.shields.io`,
   GitHub workflow badges (`https://github.com/<owner>/<repo>/actions/workflows/<file>/badge.svg`), `zenodo.org/badge`.
   Exceptions on the full track and the full profile only, third-party services that can be unavailable or change without notice.
   Live widgets, which change with the data they show: `github-stats-extended.vercel.app` (stats and top-language cards),
   `streak-stats.demolab.com` (streak card), `komarev.com/ghpvc` (visitor counter), `contrib.rocks/image` (contributor image).
   Fixed images, not counted as widgets: `github.com/<login>.png` (avatars and organisation logos),
   `raw.githubusercontent.com/github/explore/` at a pinned commit (skill icons). No other host.
6. A hook snippet replaces the core marker of that hook and the lines the marker names, so exactly one marker per hook remains.
   Lean: chosen optional blocks go where the core's optional-block `slot:` line is, in the order features, architecture, compat,
   callouts; demo and credits replace their own marker lines. Full: blocks sit where the full template puts them. A block the
   template has no place for goes after Usage (`README.full.md`) or after the Using section (`README.full-tasks.md`), each under
   its own `##` heading, in the order of the catalog table; `contents` goes right after the hero and badges instead. In
   `README.full.md` each added `##` section also gets a table-of-contents entry and a back-to-top line. Every snippet starts with
   its marker, so the next composer can find it. The markers of blocks that are not used are deleted.
7. Every Markdown link URL is defined once, in the reference list at the bottom of the README; reference definitions at
   the end of a snippet move there, and a label already defined there with the same URL is kept once. Exceptions: URLs inside
   raw HTML attributes, where reference links do not work, and URLs inside code blocks. A lean variant may use the definitions
   of `templates/README.core.md` (or `PROFILE.core.md`) without repeating them; in a full template it brings them along.
   Variants for the full track or the full profile define every label they use.
8. Allowed constructs: GFM Markdown, tables, GitHub alerts, fenced `mermaid`, `geojson` and `topojson`, and these HTML elements:
   `<div>`, `<p>` and `<h3>` with `align`; `<a>` with `href` and `title`; `<img>` with `src`, `alt`, `width`, `height` and `align`;
   `<picture>`, `<source>`, `<details>`, `<summary>`, `<kbd>`, `<sub>`, `<br>`, `<b>`, `<strong>`, `<code>`, `<ol>`, `<ul>`, `<li>`,
   `<table>`, `<tr>`, `<td>` with `align`. Never `style`, `class`, `<script>` or `<iframe>`; never `id`, except
   `<a id="readme-top"></a>` from the `back-to-top` block, whose other variant is `<a name="readme-top"></a>`.
   See [docs/RENDERING.md][rendering] for what is verified.
9. Profile track: `templates/PROFILE.core.md` (lean: <= 60 lines, <= 6 badges, no live widgets) or, when the user asks for a
   full profile, `templates/PROFILE.full.md` or one of the seven ready-made styles in `templates/profile-styles/`
   (<= 120 lines, <= 30 badges, <= 4 live widgets). Badges are all `img.shields.io` images: skill, contact and static badges.
   Live widgets are the images rule 5 lists as such; skill icons and avatars do not count. It uses the `profile` pack and, on a
   full profile, the `stats-cards` block; no other project block. Rule 1 does not apply. Checked by reading.
10. Variants per block file: at most 4, except badges 6, callouts 7, credits 8, demo 5, hero 6, profile 14, quickstart 6, stats-cards 6.
11. Wording exceptions on the full track, where the source layouts differ from `agent/COMPOSE.md` rule 13:
    roadmap items need no issue link each when the section links to the issue list; the task checklist of the iuricode layout
    needs neither, when a roadmap file, milestones or issues in the repository back each task; the lead sentences of the
    iuricode layout ("The project is still under development ...", "Before you start ...", "To install / use / contribute to
    ..., follow these steps:") stay although they restate their heading; emoji in headings only when the user asks for that
    style. Everything else in `agent/COMPOSE.md` rule 13 applies.
12. Badge URLs. A status badge reports a fact about this repository, and its URL names this repository or its workflow,
    package or DOI. Technology badges (`built-with`, profile skills) name the technology; contact and social badges (LinkedIn,
    email, followers) name the owner's account. All of them count in the badge caps above.
13. Who checks what. `scripts/check.mjs` checks project-track READMEs for: leftover slots and `slot:` comments, reference links
    used and defined and each URL defined once, relative link targets, image hosts per track, badge counts per track (images
    in HTML spanning several lines and `<source srcset>` included), built-with badges, hero images, live widgets, optional and
    non-hook block counts, block markers of the wrong track or of the profile pack, the back-to-top anchor and links per
    section, disallowed HTML, listed words and line caps. Everything else is checked by reading: "include when" evidence,
    sentence and nav-link counts, rendered sizes, one badge style per row, roadmap and table row caps, wording rules other
    than the listed words, the table-of-contents entries, and every profile cap.

## Catalog

| id | Kind | Problem it solves | Include when (evidence) | Cap |
| --- | --- | --- | --- | --- |
| hero | hook | Identity in 5 seconds. Variants: text-only (the core default), centered logo with light/dark `<picture>`, wide banner, centered logo and links (full), title only (full), centered title with tagline, badges and nav row (full) | Logo or banner variant only if that image file exists; each nav link only if its target exists | 1 image, rendered height <= 200 px; 1 sentence; <= 4 nav links. Full, centered title and nav row: a bold tagline plus one line, <= 6 nav links |
| badges | hook | Health at a glance. Variants: the core default, library, app/service, research; full track: project shields, repository statistics, community | Each badge needs a live source: a workflow file, a published package, a LICENSE file, the GitHub repository; a contact badge, the owner's account (rule 12) | <= 4 (profiles: lean <= 6, full <= 30, rule 9, checked by reading, not by `scripts/check.mjs`); full track <= 6; one row; one style; lean: no static or vanity badges |
| quickstart | hook | First success for a person and for an agent. Variants: the core default, single command, per-package-manager `<details>`, Docker, MCP config / agent prompt; full track: getting started, per-OS install | MCP or CLI variant only if the repo ships that entry point | Lean: <= 3 commands on the human path; 1 visible variant plus <= 2 collapsed. Full: every command has a source; getting started has the source's five steps, of which setup and configuration are optional |
| demo | optional | Proof of life. Variants: single image, light/dark pair, one image plus a grid in `<details>`, terminal capture, HTML image | A screenshot, GIF or recording exists in the repo | 1 visible; <= 3 more inside one `<details>`; GIF <= 5 MB |
| features | optional | Scannable capability and maturity table | >= 4 distinct capabilities, or capabilities at different maturity levels | <= 7 rows, <= 3 columns; status is Stable, Beta or Planned; <= 2 Planned rows, each linked to an issue |
| architecture | optional | How the parts fit: one stack line plus one Mermaid diagram or directory map; full track: a folder tree with a comment per entry | >= 3 runtime components or packages visible in manifests. Full, annotated tree: >= 3 top-level folders or files that exist | 1 diagram, <= 12 nodes; stack <= 6 items as text, not badges (badges: `built-with`). Annotated tree: <= 12 entries, no stack line |
| compat | optional | What is supported: OS, runtime versions, platforms | The CI matrix or manifest declares more than one target | <= 6 rows or lines; values from CI or the manifest, each with its source; a summary, not the CI matrix cell by cell |
| callouts | optional | One thing the reader must not miss and collapsed content. Variants: preview, breaking change, security, FAQ, tip, important, collapsed section | A fact with a source needs to interrupt the reader | <= 2 alerts, never adjacent, never inside another element; <= 3 `<details>` |
| credits | optional | Contributors, acknowledgments, sponsors, citation. Full track adds: contributor image, avatar table, resource list, credits with a licence note | >= 3 contributors, a CITATION.cff, a funding file, or upstream work the project builds on | Lean: <= 5 acknowledgments, each with a reason; contributors as a link. Full: <= 10 resources or credited projects; <= 12 avatars; the licence note only for content adapted under a licence |
| toc | full | Table of contents. Variants: collapsible `<details>` with a nested list, link list | The README has >= 5 `##` sections | 1 per README; one entry per kept heading, except `### Top contributors:`, which the othneildrew table of contents leaves out; nesting one level |
| back-to-top | full | A link back to the top at the end of each section. Variants: `id` anchor (the source's), `name` anchor | A `toc` block is used | 1 anchor; <= 1 link per `##` section, plus one at the end of a `built-with` subsection (rule 3) |
| about | full | What the project is. Variants: screenshot with reasons, blockquote intro | Screenshot variant: the image file exists. Intro: a description in the docs or manifest | 1 image; <= 5 reasons; intro <= 3 lines |
| built-with | full | Major frameworks and libraries as linked badges | Each technology is named in a manifest | <= 12 badges, one style, counted apart from the status row |
| roadmap | full | Planned and finished work as a task list. Variants: checklist with issue link, task checklist | Issues, milestones or a roadmap file in the repo | <= 12 items; nesting one level; the checklist variant links to the issue list; the task checklist needs no links (rule 11) |
| contributing | full | How to contribute. Variants: fork steps, fork steps with docs link, invitation | The repo accepts pull requests: CONTRIBUTING.md, a PR template, or the owner says so | 5 steps; invitation only if CONTRIBUTING.md exists |
| contact | full | Who to contact and the project link | The owner supplies the contact details | 1 contact line plus the project link; an email address only if the owner chose to publish it |
| stats-cards | full | GitHub statistics as live images. Variants: stats card, top languages, stats card in HTML, dashboard table, visitor counter, centered visitor counter | The user asks for stats cards; the GitHub user exists | <= 4 live widgets (rule 5); full track and full profile only |
| map | full | An interactive map. Variants: GeoJSON (the source's example), TopoJSON (added by the kit; the source names the format only) | A GeoJSON or TopoJSON file in the repo | 1 map; data from that file |
| contents | full | What a collection repository holds, for a reader who picks a file from it. Variants: folder table, how-to-use steps, link table, link with a guide to its contents | The repository is a collection of files to pick from (templates, examples, guides); each row or link names a folder or file that exists | <= 7 rows per table, <= 3 columns; how-to-use: 3 to 5 steps |
| profile | profile | Profile-track pack: intro, current focus, project cards, contact pills; full profile: the seven iuricode profile styles, one ready-made file each in `templates/profile-styles/` | Only when composing a profile template | Lean profile <= 60 lines, no live widgets; full profile: rule 9; checked by reading, not by `scripts/check.mjs` |

`scripts/check.mjs` fails when a row here has no block file or a block file has no row here, when the optional or full ids
in this table differ from the ones it knows, and when rule 10 differs from its variant caps.

[badge-catalog]: ../docs/BADGE-CATALOG.md
[rendering]: ../docs/RENDERING.md
