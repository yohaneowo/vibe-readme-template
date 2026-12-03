<div align="center">

<!-- block:hero · the core text is the default variant (text-only). A blocks/hero.md variant replaces everything from this marker through the nav-link row; use one only if a logo or banner file exists in the repo. -->
# vibe-readme-template

**A README template, a catalog of optional blocks and a contract that tells a coding agent how to compose a README from facts in your repository.**

[Quickstart][quickstart] · [Block catalog][catalog] · [Composer contract][compose] · [Report a bug][issues]

<!-- block:badges · the core lines are the default variant. A blocks/badges.md variant replaces this marker and the badge lines. Max 4, one row. Each reports a live fact about this repo. Delete any you cannot back. -->
[![CI][ci-badge]][ci-url]
[![License][license-badge]][license-url]

</div>

## What it does

- [`templates/README.core.md`][core]: a project README skeleton with double-brace slots, instruction comments and block markers. This is the lean track, the default.
- [`templates/README.full.md`][full] and [`README.full-tasks.md`][full-tasks]: the full track, with the complete section sets of othneildrew/Best-README-Template and of iuricode/readme-template, built from the same blocks; the catalog also gives the order of iuricode's collection homepage.
- [`blocks/INDEX.md`][catalog]: a catalog of 20 blocks, each with the evidence it needs and its caps, plus the Legacy Compatibility Overrides, the one list of where the full track departs from the lean rules; snippets sit in one file per block, ready-made badge URLs in [`docs/BADGE-CATALOG.md`][badge-catalog].
- [`agent/COMPOSE.md`][compose]: a 45-line contract a coding agent follows to inspect a repository, list facts with sources, pick a track and blocks and fill the template into README.draft.md.
- [`scripts/check.mjs`][check]: an optional Node.js script with no dependencies that checks project-track READMEs and fails on leftover slots, undefined or unused reference links, relative links to files that do not exist, image hosts that are not allowed, more than 4 badges, more than 3 optional blocks, more than 180 lines and listed words. With `--track full` it applies the full-track caps of the overrides instead. Rule 10 of the catalog lists every check, including the HTML elements and attributes it rejects, and what is left to reading.
- [`templates/PROFILE.core.md`][profile-core], [`templates/PROFILE.full.md`][profile-full] and [`blocks/profile.md`][profile-pack]: the same conventions for a GitHub profile README; the full template holds the seven iuricode profile styles, and [`templates/profile-styles/`][profile-styles] has each style assembled in one file. GitHub shows a profile README from a public repository named after your user name.

The full track adds blocks the lean track does not use: a collapsible table of contents, back-to-top links, built-with badges, a roadmap checklist, numbered contributing steps, a contact section, stats cards, maps, and folder and template tables for a collection repository.
It also adds the six-badge shields row, the contributor image and avatar table. [`docs/LEGACY-COVERAGE.md`][coverage] lists where each pattern of the two source templates lives.

## Quickstart

<!-- block:quickstart · the core text down to the next heading is the default variant. A blocks/quickstart.md variant replaces everything from this marker to the next heading. -->
Requires Git to clone the kit. The template, the blocks and the contract are Markdown files and need nothing installed.

**Run it yourself**

From the root of your own project, clone the kit next to it and copy the template to a new draft file:

```sh
git clone https://github.com/yohaneowo/vibe-readme-template.git ../vibe-readme-template
cp ../vibe-readme-template/templates/README.core.md README.draft.md
```

For the full layout, copy `templates/README.full.md` or `templates/README.full-tasks.md` instead. Your existing README.md stays untouched. Fill every double-brace slot in README.draft.md from facts in your repository, delete every `slot:` comment, then check it as shown under Usage.

**Or hand it to a coding agent**

Replace `COMMIT` with a tag or commit SHA of this repository that you have read, then paste this into Claude Code, Codex, Cursor or another coding agent:

```text
Write README.draft.md in the root of this repository by following the contract at
https://raw.githubusercontent.com/yohaneowo/vibe-readme-template/COMMIT/agent/COMPOSE.md
with KIT = https://raw.githubusercontent.com/yohaneowo/vibe-readme-template/COMMIT
Do not modify README.md. Do not run any command until I allow it. Show me the FACTS list and the decision table.
```

The agent writes README.draft.md and leaves README.md as it is. To check the draft with the script under Usage, clone the kit next to your project as in the first command above.

## Usage

Read the draft, whether you or an agent wrote it, and replace README.md with it only when you are satisfied.
The check is optional and needs Node.js; CI runs it on Node.js 22. Run it from your project directory, with `--track full` before `--readme` for a draft built from a full template, and replace README.md once it reports 0 failures:

```console
$ node ../vibe-readme-template/scripts/check.mjs --readme README.draft.md
check: 1 file read, 0 failures
$ mv README.draft.md README.md
```

Without Node.js, read the draft against the caps in [blocks/INDEX.md][catalog], then replace README.md with it.

With no arguments, the script checks the kit it belongs to: the line caps of the five templates, the seven profile styles and the contract; the reference links of the templates and profile styles;
the catalog and block files, CLAUDE.md, the root README.md and `examples/*/README.md`. Other README files in this repository are not read. Rule 10 of the catalog lists what it checks and what is left to reading.
The script checks project-track READMEs only. For a profile README, check the profile caps in the `badges` and `profile` rows of the catalog by reading.
Two composed examples, each with its FACTS list and decision table: [`examples/`][examples]

<!-- block:callouts · preview -->
> [!NOTE]
> vibe-readme-template is a preview (v0.1). File names, caps and contract wording can change between preview versions.

## Known limitations

- The centered hero relies on `align` and `width` surviving GitHub's sanitiser, and the HTML image snippets on relative paths in `src` and `srcset` being rewritten. GitHub documents neither. If `align` is dropped, the hero renders left-aligned. Light/dark `<picture>` switching is documented. Details are in [docs/RENDERING.md][rendering].
- Rendering outside github.com, for example on package registries or in editors, is not tested.
- `scripts/check.mjs` does not validate heading anchors: a reference defined as `#quikstart` passes even if no such heading exists.
- Stats cards, the streak card, the visitor counter, avatars and the contributor image are live images from third-party services that can be unavailable. The public github-readme-stats instance the source templates use answered 503 when checked on 2026-12-03, so the kit uses [GitHub-Stats-Extended][gse], which documents how to run your own instance.
- The source's back-to-top anchor relies on GitHub keeping `id="readme-top"`, which GitHub does not document; the `<a name="readme-top">` variant is a documented custom anchor. See [docs/RENDERING.md][rendering].
- The caps (4 badges, 3 optional blocks, 180 lines) are defaults chosen by judgement. `scripts/check.mjs` enforces them only for the files it reads, and only the project-track caps: on a profile README it applies the project caps (4 badges, 180 lines) instead of the profile caps (6 badges, 60 lines).
- `scripts/check.mjs` does not catch every form of the caps, for example a badge shown only as a `srcset` candidate of a `<source>` element, or a `src=` split from its file name over two lines. Rule 10 of the catalog lists these forms; check them by reading.
- An agent chooses blocks by reading prose conditions in the catalog. A person should read its decision table before accepting the README.
- A README may repeat up to three quickstart commands from AGENTS.md. The check does not compare such copies, and it does not confirm that a command exists in a manifest. This README repeats none: its commands are for adopting the kit, and AGENTS.md holds the commands for changing it.
- Capturing command output means running the target repository's code; allow it only for code you trust. Load the kit by a pinned tag or commit, not a branch. The listed-word check covers English only.

## Status

Preview (v0.1). The project track has a lean and two full templates, a contract, a catalog, a check script and two composed lean examples. The profile track has a lean and a full template, the seven full styles as files and a block pack, and no contract or example yet.

## Where things live

| You want to | Go to |
| --- | --- |
| See every block, the evidence it needs and its caps | [blocks/INDEX.md][catalog] |
| Decide what belongs in README.md, AGENTS.md or llms.txt | [agent/SSOT.md][ssot] |
| See which GitHub rendering behaviour is verified | [docs/RENDERING.md][rendering] |
| See alerts, collapsed sections, diagrams and maps next to their code | [docs/FORMATTING.md][formatting] |
| Change this repository | [AGENTS.md][agents] |

## Contributing

Issues and pull requests are welcome. Caps, the check commands and which file owns what are in [AGENTS.md][agents].

<!-- block:credits · acknowledgments -->
## Acknowledgments

This kit learned from three earlier README template projects:

- [othneildrew/Best-README-Template][ack-1]: a project README template. Its section set is the full template `templates/README.full.md`.
- [kautukkundan/Awesome-Profile-README-templates][ack-2]: a collection of profile README templates in folders by style.
- [iuricode/readme-template][ack-3]: README templates for repositories and profiles in folders by topic. Its repository layout is `templates/README.full-tasks.md`, its profile styles are `templates/PROFILE.full.md` and `templates/profile-styles/`, its badge catalog and cards are in `docs/BADGE-CATALOG.md`.

Every pattern of othneildrew/Best-README-Template and iuricode/readme-template is available in its original form, as a block variant, a template or a catalog entry.
Where the lean track takes a different approach (a text stack line, a contributors link, Planned rows in a features table), the original form sits next to it on the full track.
[`docs/LEGACY-COVERAGE.md`][coverage] maps each pattern to its place in the kit; licence notices are in [`THIRD_PARTY_NOTICES.md`][notices].

## License

[MIT][license-url] © yohaneowo

<!-- Reference links: every Markdown link URL in this file is declared once, here. -->
[quickstart]: #quickstart
[catalog]: blocks/INDEX.md
[compose]: agent/COMPOSE.md
[issues]: https://github.com/yohaneowo/vibe-readme-template/issues/new/choose
[core]: templates/README.core.md
[full]: templates/README.full.md
[full-tasks]: templates/README.full-tasks.md
[profile-full]: templates/PROFILE.full.md
[profile-styles]: templates/profile-styles/
[formatting]: docs/FORMATTING.md
[badge-catalog]: docs/BADGE-CATALOG.md
[coverage]: docs/LEGACY-COVERAGE.md
[notices]: THIRD_PARTY_NOTICES.md
[gse]: https://github.com/stats-organization/github-stats-extended
[check]: scripts/check.mjs
[profile-core]: templates/PROFILE.core.md
[profile-pack]: blocks/profile.md
[examples]: examples/
[rendering]: docs/RENDERING.md
[ssot]: agent/SSOT.md
[agents]: AGENTS.md
[ack-1]: https://github.com/othneildrew/Best-README-Template
[ack-2]: https://github.com/kautukkundan/Awesome-Profile-README-templates
[ack-3]: https://github.com/iuricode/readme-template
[ci-badge]: https://github.com/yohaneowo/vibe-readme-template/actions/workflows/check.yml/badge.svg
[ci-url]: https://github.com/yohaneowo/vibe-readme-template/actions/workflows/check.yml
[license-badge]: https://img.shields.io/github/license/yohaneowo/vibe-readme-template
[license-url]: LICENSE
