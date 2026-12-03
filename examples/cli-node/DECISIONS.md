# How README.md was composed

Composed by following `agent/COMPOSE.md` v0.1 and `templates/README.core.md` v0.1 with KIT set to the repository root (`../..`).
The result was written to README.draft.md, checked with `node ../../scripts/check.mjs --readme README.draft.md`
(observed: `check: 1 file read, 0 failures`), and then moved to README.md with `mv README.draft.md README.md`.
The repository is this directory. Files above it that apply here are named with `../../`.

## FACTS

| Claim | Source |
| --- | --- |
| Name is `tally-cli` | package.json:2 |
| Purpose: count lines, words and characters in text files | package.json:4 |
| Install command: none; there are no dependencies | package.json (no `dependencies` field) |
| Run command: `node tally.mjs <file ...>`; standard input when no file is given | tally.mjs:19, tally.mjs:22-23 |
| Quickstart commands `cd examples/cli-node` and `node tally.mjs package.json`, from the root of a clone of the kit | observed: in a fresh clone of the kit, `node tally.mjs package.json` run in examples/cli-node printed `     16      35     283 package.json` |
| Verify command: `npm test` in this directory, which runs `node --test` | package.json:10, ../../.github/workflows/check.yml:23-24 |
| Runtime: Node.js >= 20 | package.json:13 |
| License: MIT; copyright holder yohaneowo | package.json:15, ../../LICENSE:1-3 |
| CI workflow: `check.yml` is configured to run `npm test` in this directory | ../../.github/workflows/check.yml:22-24 |
| Docs URL: none | no docs/ directory, no URL in package.json |
| Version source: package.json `version` 0.1.0. The repository has no verifiable package-publishing source | package.json:3; no publish workflow, no registry URL in package.json |
| Logo and screenshot files: none | no image files in this directory |
| Runtime components: 1 (`tally.mjs`) | package.json:6-8 |
| Git remote: none configured; repository URL taken from the kit's README | ../../README.md reference list |
| AGENTS.md nearest to this directory: the root one | ../../AGENTS.md |
| Capabilities: per-file counts, total row, standard input, code point counting | tally.mjs:6-10, tally.mjs:27-32, tally.test.mjs:17-19 |
| U+1F600 counts as one character | observed: `printf '\xF0\x9F\x98\x80' \| node tally.mjs` printed `      1       1       1` |

## Decision table

| Block | In or out | Fact that decides it |
| --- | --- | --- |
| hero | in, core default (text-only) | No logo or banner file |
| badges | in, core default with the Version line deleted | check.yml runs this directory's tests; ../../LICENSE exists. No package-publishing source, so no version badge |
| quickstart | in, core default (README.core.md v0.1) | One run command; no MCP server or Docker file |
| demo | out | No screenshot, GIF or recording file |
| features | out | Four capabilities meet the condition, but the table would repeat "What it does" line for line |
| architecture | out | One runtime component |
| compat | out | One Node.js version in CI; package.json declares one lower bound |
| callouts | out | No fact needs to interrupt the reader |
| credits | out | No CITATION.cff, funding file or upstream work |

## Output observed

`node tally.mjs package.json`, the U+1F600 count and `npm test` were run on Node.js v26.13.1 (Windows) on 2026-12-03.
The README quotes the first one. The Usage output comes from running the snippet with `node --input-type=module`.

## Not confirmed by running

- Node.js 20, the lower bound in package.json, was not run here.
- The CI badge and issue URLs point at the published repository, which did not exist when this file was written.
- No CI run exists yet, so the README says the tests are configured in CI, not that they passed there.

## Removed from an old README

Nothing. There was no README before.
