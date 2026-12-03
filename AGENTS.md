# AGENTS.md

Rules for coding agents that change this repository. The README is for people evaluating the kit; this file is for work inside it.

## Commands

```sh
node scripts/check.mjs
node --test scripts/check.test.mjs
(cd examples/cli-node && npm test)
(cd examples/lib-python && python -m unittest)
```

Run all four from the repository root before you commit; each example runs in its own subshell. CI runs the same commands from `.github/workflows/check.yml`.
`node scripts/check.mjs --readme <path>` checks a single project-track README outside this repository; profile READMEs are checked by reading.

## Which file owns what

| File | Owns | Rule |
| --- | --- | --- |
| `templates/README.core.md` | The project-track skeleton | <= 120 lines. Change only with a version bump in its first line. |
| `templates/PROFILE.core.md` | The profile-track skeleton | <= 40 lines. Same slot and comment conventions as the core. |
| `agent/COMPOSE.md` | The composer contract | <= 45 lines. Every rule must be checkable against repository files. |
| `blocks/INDEX.md` | The catalog: every block, its "include when" evidence and its caps | The normative source for caps and conditions. The core header, `agent/COMPOSE.md` and `scripts/check.mjs` mirror its numbers. |
| `blocks/<id>.md` | Snippets for one block | 1 to 4 `## variant:` sections, one fenced snippet each, at most 3 note lines. No metadata. |
| `agent/SSOT.md` | The README / AGENTS.md / llms.txt boundary | Change the table and the rules together. |
| `docs/RENDERING.md` | Which rendering behaviour is verified, with sources | A claim moves to "Verified" only with a source page that states it. |
| `scripts/check.mjs` | Structural checks | Node standard library only. One output line per failure, as `file:line: message`. Its caps mirror `blocks/INDEX.md`. |
| `scripts/check.test.mjs` | Regression tests for the check script | `node:test` only. Add a case for every check you fix or add. |
| `examples/*/` | Real fixture projects with READMEs composed by the contract | Their tests must pass. `DECISIONS.md` holds the FACTS list and the decision table; each command has a source line or an `observed` line. |
| `README.md` | The kit's own README, composed from the core template | Must pass `node scripts/check.mjs`. |

## Conventions

- Slots are `{{name}}`. Instructions are `<!-- slot: ... -->` comments. Block markers are `<!-- block:<id> ... -->`; the marker of each used block stays in a composed README, markers of unused blocks are deleted.
- Markdown links are reference-style, defined once at the bottom of the file. Inside raw HTML attributes, write relative paths inline; URLs inside code blocks stay as they are.
- Allowed HTML: `<div align="center">`, `<picture>`, `<source>`, `<img>` with `width` and `alt`, `<details>`, `<summary>`, `<kbd>`, `<sub>`.
  Never `style`, `class`, `id`, `<script>` or `<iframe>`.
- Wording in public files: plain statements. Do not use fast, powerful, seamless, robust, modern, simple, easy,
  revolutionary, blazing or cutting-edge as claims. No emoji in headings, no exclamation marks, no "Welcome to".
- Output pasted into any README or DECISIONS.md must come from a run you observed.
- All files in English, LF line endings (`.gitattributes`).

## Off limits

- Do not add a runtime dependency to `scripts/check.mjs` or to the examples.
- Do not add images that are not committed to the repository, or hotlinked widgets other than badges.
- Do not raise a cap to make the check pass. Change the content, or change the cap in `blocks/INDEX.md` and in every file that mirrors it (the core header, `agent/COMPOSE.md`, `scripts/check.mjs`) in a separate pull request that says why.

## Pull requests

One concern per pull request. Say which cap or rule it touches, and paste the output of the four commands above.
