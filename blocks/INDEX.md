# Block catalog v0.4

This file is the catalog and the normative source for "include when" conditions and caps.
The template headers, `agent/COMPOSE.md` and `scripts/check.mjs` repeat some of these numbers; they mirror this file,
and where a copy disagrees, this file wins. `scripts/check.mjs` fails when the copies it can read disagree with its own caps.
Block files under `blocks/` hold snippets and nothing else. Ready-made badge URLs are in [docs/BADGE-CATALOG.md][badge-catalog].

## Global rules

1. Project track: the core hooks (hero, badges, quickstart) are always present, with exactly one variant each.
   The core template's own text counts as the default variant of each hook. The full track: override 1.
2. Optional blocks: at most 3 per README. A composed README is at most 180 lines. Blocks of kind `full` are not used.
3. A block goes in only when the evidence in its "Include when" column exists in the repository.
4. Images are files committed to the repository, each with alt text. The one exception is badge images from these
   badge hosts: `img.shields.io`, GitHub workflow badges (`https://github.com/<owner>/<repo>/actions/workflows/<file>/badge.svg`),
   `zenodo.org/badge`. Every badge URL points at this repository: its workflow, package, licence or DOI.
5. A hook snippet replaces the core marker of that hook and the lines the marker names, so exactly one marker per hook remains.
   Chosen optional blocks go where the core's optional-block `slot:` line is, in the order features, architecture, compat,
   callouts; demo and credits replace their own marker lines. Every snippet starts with its marker, so the next composer
   can find it. The markers of blocks that are not used are deleted.
6. Every Markdown link URL is defined once, in the reference list at the bottom of the README; reference definitions at
   the end of a snippet move there, and a label already defined there with the same URL is kept once; when the URL is
   already defined under another label, the snippet uses that label and its own definition is dropped. Exceptions: relative
   paths inside raw HTML attributes, where reference links do not work, and URLs inside code blocks. A variant may use the
   definitions of `templates/README.core.md` (or `PROFILE.core.md`) without repeating them.
7. Allowed constructs: GFM Markdown, `<div align="center">`, `<picture>`, `<source>` and `<img>` with `width` and `alt`,
   `<details>` and `<summary>`, `<kbd>`, `<sub>`, tables, GitHub alerts, fenced `mermaid`.
   Never `style`, `class`, `id`, `<script>` or `<iframe>`. See [docs/RENDERING.md][rendering] for what is verified.
8. The profile track uses `templates/PROFILE.core.md` and the `profile` pack only. Project blocks do not go into a profile,
   and rule 1 does not apply to it. A full profile: override 12.
9. A block file has 1 to 4 variants; override 13 names the blocks that have more.
10. Who checks what. `scripts/check.mjs` checks project-track READMEs for: leftover slots and `slot:` comments, reference
    links used and defined and no URL defined under two labels, relative link targets in Markdown links, in reference
    definitions and in `src`, `href` and `srcset` values written on one line, image hosts per track, badge counts per class
    and track, hero images that are files in the repository, live widgets, optional and non-hook block counts, block markers
    of the wrong track or of the profile pack, the back-to-top anchor, back-to-top links per section (counted once per line),
    the `<script>`, `<iframe>` and `<style>` elements and the `style`, `class` and `id` attributes on any tag, written as
    an ordinary `name=value` assignment it can read on the tag (on the full track except the anchor of override 7), listed
    words and line caps. Everything else is checked by reading: any other
    element or attribute outside rule 7 (on the full track, override 7), such as a bare `<h3>` or `<ol>` in a lean README;
    "include when" evidence, sentence and nav-link counts, rendered sizes, one badge style per row, roadmap and table row
    caps, wording rules other than the listed words, the table-of-contents entries, and every profile cap. The script does
    not catch every form of a cap; these are checked by reading too: a `src=` and its file name split over two lines; the
    pinned commit of a skill-icon URL; remote images in a hero, such as two avatars; a badge shown only as a `srcset`
    candidate of a `<source>` element, whose host is checked but which is not counted (an `<img>` is counted once when it
    has a `src`, and once per `srcset` URL when it has none); a label defined twice with the same URL; `<video>` elements;
    a back-to-top link without its anchor; two back-to-top links on one line; a `style`, `class` or `id` attribute that
    comes after a quoted value containing `>`, as in `<img alt="n > 1" class="plot">`, or that has no `=`, as in
    `<div class>`.

## Legacy Compatibility Overrides

These overrides apply only to a README built explicitly on the full track: from `templates/README.full.md`,
`templates/README.full-tasks.md`, `templates/PROFILE.full.md` or a file in `templates/profile-styles/`, or in the collection
layout of override 5. A full-track project README is checked with `scripts/check.mjs --track full --readme <file>`; a full
profile is checked by reading (override 12), not with that command. They never apply to a README built
from `templates/README.core.md` or `templates/PROFILE.core.md`; those follow the global rules, the catalog and
`agent/COMPOSE.md` as written. Each override names the rule it replaces; everything it does not name still applies.

1. Track and caps. Overrides global rules 1 and 2 and `agent/COMPOSE.md` rule 6. The full track is used only when the user
   asks for it, with `templates/README.full.md`, `templates/README.full-tasks.md` or the collection layout (override 5); any
   block except `profile` may be used, including blocks of kind `full`. A full template's own text counts as the default
   variant of each hook and block it contains, and of its own sections (Usage, License).
   Full track: at most 6 status badges, 12 built-with badges, 5 social or contact badges, 10 non-hook blocks and 300 lines per README.
   Non-hook blocks are counted by distinct id, so `credits` used twice counts once. In place of the cap of 3 in
   `agent/COMPOSE.md` rule 6, optional blocks count toward these 10; each still needs a FACTS line that meets its "include when".
2. Badge classes. Overrides the badges row (evidence; "<= 4; one row; one style; no static or vanity badges"), the badge
   sentence of global rule 4 and `agent/COMPOSE.md` rule 16 ("every badge URL points at this repo"). Three classes, counted
   apart, each with its cap in override 1:
   - Status badges report a fact about this repository: workflow, package, licence, DOI, contributors, forks, stars, issues,
     pull requests, size, languages, and the static PRs-welcome badge that links CONTRIBUTING.md. Each points at this
     repository or a file in it. One row, one style. Every badge that is neither of the classes below is a status badge.
   - Technology badges name a framework, library or tool and sit in a `built-with` block (for a profile skills section, see
     override 12). Each names a technology from a manifest and links its project page. One style.
   - Social or contact badges name the owner's account or a way to reach the owner: LinkedIn, email, followers, the
     contact rows of the profile styles. They point at that account, not at this repository; one may sit in the status row,
     as LinkedIn does in `badges · project shields`. `scripts/check.mjs` counts a badge as social or contact when its link
     starts with `mailto:` or goes to linkedin.com, twitter.com, x.com, facebook.com, instagram.com, wa.me or a GitHub user
     page (`https://github.com/<login>`), or when its image is a followers badge (`img.shields.io/github/followers/`).
3. Image hosts. Overrides global rule 4 and `agent/COMPOSE.md` rule 10. Besides files in the repository and the badge hosts,
   images may come from these third-party services, which can be unavailable or change without notice. Live widgets, which
   change with the data they show: `github-stats-extended.vercel.app` (stats and top-language cards),
   `streak-stats.demolab.com` (streak card), `komarev.com/ghpvc` (visitor counter), `contrib.rocks/image` (contributor
   image). Fixed images, not counted as widgets: `github.com/<login>.png` (avatars and organisation logos),
   `raw.githubusercontent.com/github/explore/` at a pinned commit (skill icons). No other host.
4. Placement. Overrides global rule 5 for the two full templates. Blocks sit where the full template puts them. A block the
   template has no place for goes after Usage (`README.full.md`) or after the Using section (`README.full-tasks.md`), each
   under its own `##` heading, in the order of the catalog table. In `README.full.md` each added `##` section also gets a
   table-of-contents entry and a back-to-top line. Markers stay and unused markers are deleted, as in rule 5.
5. Collection layout, the iuricode `README.md`. Overrides global rules 1 and 5, `agent/COMPOSE.md` rule 4 and override 4.
   For a repository that is a collection of files to pick from (`contents` row), when the user asks for this layout. It has no
   template file: start from an empty README.draft.md and add, in this order:
   (a) `hero · centered title and nav row`, with `badges · community` at its badges slot; (b) `contents · folder table`;
   (c) `contents · how to use`, which is the quickstart hook of this layout: no other quickstart variant is added and no
   quickstart marker stays; (d) `callouts · tip` right after the steps; (e) one `contents · link table` per collection, then
   `contents · link with guide` for a collection of one file; (f) `architecture · annotated tree`; (g) `contributing ·
   contributions welcome`; (h) the `## License` section of `templates/README.full-tasks.md`, with its `[license-url]`
   definition; (i) `credits · credits with licence note`. Leave out a part that has no evidence. No table of contents and
   no back-to-top links. Reference definitions go to the bottom, as in rule 6.
6. Links. Overrides the exception of global rule 6 and `agent/COMPOSE.md` rule 11. Absolute URLs may also sit inline in raw
   HTML attributes (`href`, `src`), as the source layouts write them. Variants for the full track or the full profile define
   every label they use; a lean variant placed in a full template brings the core definitions it uses along.
7. HTML. Overrides global rule 7. Also allowed: fenced `geojson` and `topojson`; `<div>`, `<p>` and `<h3>` with `align`;
   `<a>` with `href` and `title`; `<img>` with `src`, `alt`, `width`, `height` and `align`; `<br>`, `<b>`, `<strong>`,
   `<code>`, `<ol>`, `<ul>`, `<li>`, `<table>`, `<tr>`, and `<td>` with `align`. Still never `style`, `class`, `<script>` or
   `<iframe>`; `id` only on `<a id="readme-top"></a>` from the `back-to-top` block, whose other variant is
   `<a name="readme-top"></a>`.
8. Table of contents and back-to-top. Overrides the `toc` cap "one entry per kept heading" and the `back-to-top` cap "<= 1
   link per `##` section" for the othneildrew layout: the table of contents of `README.full.md` has no entry for
   `### Top contributors:`, and About The Project has a second back-to-top link at the end of its `built-with` subsection.
9. Wording. Overrides parts of `agent/COMPOSE.md` rule 13 and the wording convention of `AGENTS.md`. Roadmap items need no
   issue link each when the section links to the issue list; the task checklist of the iuricode layout needs neither, when a
   roadmap file, milestones or issues in the repository back each task. The lead sentences of the iuricode layout ("The
   project is still under development ...", "Before you start ...", "To install / use / contribute to ..., follow these
   steps:") stay although they restate their heading. Emoji in headings, in snippets and templates that reproduce an
   emoji-heading style, stay only when the user asks for that style. Everything else in rule 13 applies.
10. Hook and optional block caps. Overrides these catalog caps on the full track. hero, `centered title and nav row`: a bold
    tagline plus one line, <= 6 nav links. quickstart, `getting started` and `per-OS install`: no 3-command cap; every
    command has a source; getting started has the source's five steps, of which setup and configuration are optional.
    architecture, `annotated tree`: evidence is >= 3 top-level folders or files that exist; <= 12 entries, no stack line.
    credits: the contributor image and the avatar table (<= 12 avatars) show contributors instead of a link; <= 10
    resources or credited projects, without a reason each; the licence note only for content adapted under a licence.
11. Links to other files and the licence line. Overrides `agent/SSOT.md` rule 3. A full-track README has no "Where things
    live" table: it links each file where a section names it, such as CONTRIBUTING.md under Contributing and the licence
    file under License. Exception, as in othneildrew's layout: the License line of `templates/README.full.md` names the
    licence file in backticks without a link.
12. Full profile. Overrides global rule 8 and the badges and profile rows for a profile built from
    `templates/PROFILE.full.md` or a file in `templates/profile-styles/`: <= 120 lines, <= 30 badges, <= 4 live widgets.
    Badges are `img.shields.io` images: skill, contact and static badges. Live widgets are the images override 3 lists as
    such; skill icons and avatars do not count. It uses the `profile` pack and the `stats-cards` block; no other project
    block. Skill badges in a profile skills section, such as the 22 of `style-06.md`, follow this instead of the technology
    badges of override 2: each names a technology the owner says they use, needs no manifest entry, and may be an image
    without a link.
    The contact row of `profile · contact badges` (iuricode `perfil/exemplo-06.md`, `style-06.md`) keeps the source's
    mix of flat-square badges and a social-style followers badge in one row. Checked by reading.
13. Variant counts. Overrides global rule 9 for the blocks that carry the source variants.
    Variants per block file: at most 4, except badges 6, callouts 7, credits 8, demo 5, hero 6, profile 14, quickstart 6, stats-cards 6.

## Catalog

| id | Kind | Problem it solves | Include when (evidence) | Cap |
| --- | --- | --- | --- | --- |
| hero | hook | Identity in 5 seconds. Variants: text-only (the core default), centered logo with light/dark `<picture>`, wide banner; full track: centered logo and links, title only, centered title with tagline, badges and nav row | Logo or banner variant only if that image file exists; each nav link only if its target exists | 1 image, rendered height <= 200 px; 1 sentence; <= 4 nav links |
| badges | hook | Health at a glance. Variants: the core default, library, app/service, research; full track (override 2): project shields, repository statistics, community | Each badge needs a live source: a workflow file, a published package, a LICENSE file | <= 4 (profile: <= 6, checked by reading, not by `scripts/check.mjs`); one row; one style; no static or vanity badges |
| quickstart | hook | First success for a person and for an agent. Variants: the core default, single command, per-package-manager `<details>`, Docker, MCP config / agent prompt; full track: getting started, per-OS install | MCP or CLI variant only if the repo ships that entry point | <= 3 commands on the human path; 1 visible variant plus <= 2 collapsed |
| demo | optional | Proof of life. Variants: single image, light/dark pair, one image plus a grid in `<details>`, terminal capture, HTML image | A screenshot, GIF or recording exists in the repo | 1 visible; <= 3 more inside one `<details>`; GIF <= 5 MB |
| features | optional | Scannable capability and maturity table | >= 4 distinct capabilities, or capabilities at different maturity levels | <= 7 rows, <= 3 columns; status is Stable, Beta or Planned; <= 2 Planned rows, each linked to an issue |
| architecture | optional | How the parts fit: one stack line plus one Mermaid diagram or directory map; full track: a folder tree with a comment per entry | >= 3 runtime components or packages visible in manifests | 1 diagram, <= 12 nodes; stack <= 6 items as text, not badges |
| compat | optional | What is supported: OS, runtime versions, platforms | The CI matrix or manifest declares more than one target | <= 6 rows or lines; values from CI or the manifest, each with its source; a summary, not the CI matrix cell by cell |
| callouts | optional | One thing the reader must not miss and collapsed content. Variants: preview, breaking change, security, FAQ, tip, important, collapsed section | A fact with a source needs to interrupt the reader | <= 2 alerts, never adjacent, never inside another element; <= 3 `<details>` |
| credits | optional | Contributors, acknowledgments, sponsors, citation; full track: contributor image, avatar table, resource list, credits with a licence note | >= 3 contributors, a CITATION.cff, a funding file, or upstream work the project builds on | <= 5 acknowledgments, each with a reason; contributors shown as a link, not a hand-written table |
| toc | full | Table of contents. Variants: collapsible `<details>` with a nested list, link list | The README has >= 5 `##` sections | 1 per README; one entry per kept heading; nesting one level |
| back-to-top | full | A link back to the top at the end of each section. Variants: `id` anchor (the source's), `name` anchor | A `toc` block is used | 1 anchor; <= 1 link per `##` section |
| about | full | What the project is. Variants: screenshot with reasons, blockquote intro | Screenshot variant: the image file exists. Intro: a description in the docs or manifest | 1 image; <= 5 reasons; intro <= 3 lines |
| built-with | full | Major frameworks and libraries as linked technology badges | Each technology is named in a manifest | <= 12 badges, one style; badge classes: override 2 |
| roadmap | full | Planned and finished work as a task list. Variants: checklist with issue link, task checklist | Issues, milestones or a roadmap file in the repo | <= 12 items; nesting one level; issue links as override 9 says |
| contributing | full | How to contribute. Variants: fork steps, fork steps with docs link, invitation, contributions welcome | The repo accepts pull requests: CONTRIBUTING.md, a PR template, or the owner says so | 5 steps; invitation and contributions welcome only if CONTRIBUTING.md exists |
| contact | full | Who to contact and the project link | The owner supplies the contact details | 1 contact line plus the project link; an email address only if the owner chose to publish it |
| stats-cards | full | GitHub statistics as live images. Variants: stats card, top languages, stats card in HTML, dashboard table, visitor counter, centered visitor counter | The user asks for stats cards; the GitHub user exists | <= 4 live widgets (override 3); full track and full profile only |
| map | full | An interactive map. Variants: GeoJSON (the source's example), TopoJSON (added by the kit; the source names the format only) | A GeoJSON or TopoJSON file in the repo | 1 map; data from that file |
| contents | full | What a collection repository holds, for a reader who picks a file from it. Variants: folder table, how-to-use steps, link table, link with a guide to its contents | The repository is a collection of files to pick from (templates, examples, guides); each row or link names a folder or file that exists | <= 7 rows per table, <= 3 columns; how-to-use: 3 to 5 steps |
| profile | profile | Profile-track pack: intro, current focus, project cards as a table, contact pills; full profile (override 12): the seven iuricode profile styles, one ready-made file each in `templates/profile-styles/` | Only when composing PROFILE.core.md, or a full profile | Whole profile <= 60 lines, checked by reading, not by `scripts/check.mjs`; no live stat widgets |

`scripts/check.mjs` fails when a row here has no block file or a block file has no row here, when the optional or full ids
in this table differ from the ones it knows, and when override 13 differs from its variant caps.

[badge-catalog]: ../docs/BADGE-CATALOG.md
[rendering]: ../docs/RENDERING.md
