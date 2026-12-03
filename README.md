<div align="center">

<!-- block:hero · default is text-only. Use a blocks/hero.md variant only if a logo or banner file exists in the repo. -->
# vibe-readme-template

**A README template, a catalog of optional blocks and a contract that tells a coding agent how to compose a README from facts in your repository.**

[Quickstart][quickstart] · [Block catalog][catalog] · [Composer contract][compose] · [Report a bug][issues]

<!-- block:badges · max 4, one row. Each reports a live fact about this repo. Delete any you cannot back. -->
[![CI][ci-badge]][ci-url]
[![License][license-badge]][license-url]

</div>

## What it does

- [`templates/README.core.md`][core]: a project README skeleton with double-brace slots, instruction comments and block markers.
- [`blocks/INDEX.md`][catalog]: a catalog of 10 blocks, each with the evidence it needs and its caps; snippets sit in one file per block.
- [`agent/COMPOSE.md`][compose]: a 45-line contract a coding agent follows to inspect a repository, list facts with sources, pick blocks and fill the template.
- [`scripts/check.mjs`][check]: a Node script with no dependencies that fails on leftover slots, broken reference links, missing relative targets, more than 4 badges, more than 180 lines and listed words.
- [`templates/PROFILE.core.md`][profile-core] and [`blocks/profile.md`][profile-pack]: the same conventions for a GitHub profile README.

## Quickstart

Requires Git, and Node.js to run the check. CI runs the check on Node.js 22.

**Run it yourself**

```sh
git clone https://github.com/yohaneowo/vibe-readme-template.git
cp vibe-readme-template/templates/README.core.md README.md
```

Fill every double-brace slot from facts in your repository, delete every `slot:` comment, then run the check shown under Usage.

**Or hand it to a coding agent**

<!-- block:quickstart · swap in an MCP or CLI variant from blocks/quickstart.md only if the repo ships one. -->
Replace `COMMIT` with a tag or commit SHA of this repository that you have read, then paste this into Claude Code, Codex, Cursor or another coding agent:

```text
Write README.md for this repository by following the contract at
https://raw.githubusercontent.com/yohaneowo/vibe-readme-template/COMMIT/agent/COMPOSE.md
with KIT = https://raw.githubusercontent.com/yohaneowo/vibe-readme-template/COMMIT
Do not run any command until I allow it. Show me the FACTS list and the decision table.
```

## Usage

Check a composed README. From a clone of this repository:

```console
$ node scripts/check.mjs --readme examples/cli-node/README.md
check: 1 file read, 0 failures
```

Without arguments, the script also checks the templates, the catalog and every README in this repository.
Two composed examples, each with its FACTS list and decision table: [`examples/`][examples]

<!-- block:callouts · preview -->
> [!NOTE]
> vibe-readme-template is a preview (v0.1). File names, caps and contract wording can change between preview versions.

## Known limitations

- The centered hero and the light/dark images rely on `align`, `width` and `<source media>` handling that GitHub does not document. If GitHub drops them, the hero renders left-aligned and readers see a single image. Details are in [docs/RENDERING.md][rendering].
- Rendering outside github.com, for example on package registries or in editors, is not tested.
- The caps (4 badges, 3 optional blocks, 180 lines) are defaults chosen by judgement. `scripts/check.mjs` enforces them only for the files it reads.
- An agent chooses blocks by reading prose conditions in the catalog. A person should read its decision table before accepting the README.
- Quickstart commands appear in both README.md and AGENTS.md. The check does not compare the two copies, and it does not confirm that a command exists in a manifest.
- Capturing command output means running the target repository's code; allow it only for code you trust. Load the kit by a pinned tag or commit, not a branch. The listed-word check covers English only.

## Status

Preview (v0.1). The project track has a template, a contract, a catalog, a check script and two composed examples. The profile track has a template and a block pack, and no contract or example yet.

## Where things live

| You want to | Go to |
| --- | --- |
| See every block, the evidence it needs and its caps | [blocks/INDEX.md][catalog] |
| Decide what belongs in README.md, AGENTS.md or llms.txt | [agent/SSOT.md][ssot] |
| See which GitHub rendering behaviour is verified | [docs/RENDERING.md][rendering] |
| Change this repository | [AGENTS.md][agents] |

## Contributing

Issues and pull requests are welcome. Caps, the check commands and which file owns what are in [AGENTS.md][agents].

<!-- block:credits · acknowledgments -->
## Acknowledgments

This kit learned from three earlier README template projects:

- [othneildrew/Best-README-Template][ack-1]: a project README template.
- [kautukkundan/Awesome-Profile-README-templates][ack-2]: a collection of profile README templates in folders by style.
- [iuricode/readme-template][ack-3]: README templates for repositories and profiles in folders by topic.

Kept from that line of work: the centered hero, reference-style links, a badge row, a screenshot near the top, a snippet library with one folder or file per concern, and collapsible sections.
Left out: the fork and pull request tutorial, a hand-written table of contents, back-to-top links, a manual roadmap checklist and hotlinked stat cards.

## License

[MIT][license-url] © yohaneowo

<!-- Reference links: every URL in this file is declared once, here. -->
[quickstart]: #quickstart
[catalog]: blocks/INDEX.md
[compose]: agent/COMPOSE.md
[issues]: https://github.com/yohaneowo/vibe-readme-template/issues/new/choose
[core]: templates/README.core.md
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
