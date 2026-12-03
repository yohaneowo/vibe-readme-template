<div align="center">

<!-- block:hero · default is text-only. Use a blocks/hero.md variant only if a logo or banner file exists in the repo. -->
# tally-cli

**A command-line tool that counts lines, words and characters in text files or standard input.**

[Quickstart][quickstart] · [Report a bug][issues]

<!-- block:badges · max 4, one row. Each reports a live fact about this repo. Delete any you cannot back. -->
[![CI][ci-badge]][ci-url]
[![License][license-badge]][license-url]

</div>

## What it does

- Prints lines, words and characters for each file named on the command line.
- Adds a `total` row when more than one file is given.
- Reads standard input when no file is given.
- Counts characters as Unicode code points, so an emoji counts as one character.

## Quickstart

Requires Node.js 20 or later. There are no dependencies to install.

**Run it yourself**

```sh
node tally.mjs package.json
```

You should see:

```text
     16      35     283 package.json
```

**Or hand it to a coding agent**

<!-- block:quickstart · swap in an MCP or CLI variant from blocks/quickstart.md only if the repo ships one. -->
Paste this into Claude Code, Codex, Cursor or another coding agent:

```text
Clone https://github.com/yohaneowo/vibe-readme-template and set it up. Run the Quickstart
in examples/cli-node/README.md and show me the output of `npm test`.
```

## Usage

```js
import { count } from './tally.mjs';

console.log(count('one two\nthree\n'));
// { lines: 2, words: 3, chars: 14 }
```

More examples: [`tally.test.mjs`][tests]

## Status

Version 0.1.0 (package.json). A fixture of the vibe-readme-template kit; its tests run in the kit's CI workflow.

## Where things live

| You want to | Go to |
| --- | --- |
| Point a coding agent at this repo | [AGENTS.md][agents] |
| See how this README was composed | [DECISIONS.md][decisions] |

## Contributing

Issues and pull requests are welcome. Rules for changes are in [AGENTS.md][agents].

## License

[MIT][license-url] © yohaneowo

<!-- Reference links: every URL in this file is declared once, here. -->
[quickstart]: #quickstart
[issues]: https://github.com/yohaneowo/vibe-readme-template/issues/new/choose
[tests]: tally.test.mjs
[agents]: ../../AGENTS.md
[decisions]: DECISIONS.md
[ci-badge]: https://github.com/yohaneowo/vibe-readme-template/actions/workflows/check.yml/badge.svg
[ci-url]: https://github.com/yohaneowo/vibe-readme-template/actions/workflows/check.yml
[license-badge]: https://img.shields.io/github/license/yohaneowo/vibe-readme-template
[license-url]: ../../LICENSE
