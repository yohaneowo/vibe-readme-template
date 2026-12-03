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
`node scripts/check.mjs --readme <path>` checks a single project-track README outside this repository against the lean caps; add `--track full`
for a README built from a full template. Profile READMEs are checked by reading.

## Which file owns what

| File | Owns | Rule |
| --- | --- | --- |
| `templates/README.core.md` | The project-track skeleton | <= 120 lines. Change only with a version bump in its first line. |
| `templates/README.full.md`, `templates/README.full-tasks.md` | The full-track skeletons: the othneildrew and iuricode section sets | <= 220 lines each. Built from block snippets; their Usage and License sections are their own text (`blocks/INDEX.md`, override 1). Version in the first line. |
| `templates/PROFILE.core.md` | The profile-track skeleton | <= 40 lines. Same slot and comment conventions as the core. |
| `templates/PROFILE.full.md` | The full profile skeleton: the seven iuricode profile styles | <= 220 lines. Built only from `profile` and `stats-cards` snippets. |
| `templates/profile-styles/style-0N.md` | One full profile style each, assembled as in iuricode `perfil/exemplo-0N.md`, ready to copy | <= 220 lines. Built only from `profile` and `stats-cards` snippets; within override 12 of `blocks/INDEX.md`. |
| `agent/COMPOSE.md` | The composer contract | <= 45 lines. Every rule must be checkable against repository files. |
| `blocks/INDEX.md` | The catalog: every block, its "include when" evidence, its caps, and the Legacy Compatibility Overrides, the one place that states where the full track departs from the other rules | The normative source for caps and conditions. The template headers, `agent/COMPOSE.md` and `scripts/check.mjs` mirror its numbers. |
| `blocks/<id>.md` | Snippets for one block | 1 to 4 `## variant:` sections (more only where `blocks/INDEX.md` says so); one fenced snippet each, at most 3 note lines. No metadata. |
| `docs/BADGE-CATALOG.md` | Ready-made badge URLs, card previews with their code, themes and icon names | URLs copied from the source repositories; each section names its source and states every change (host, names, labels). |
| `docs/FORMATTING.md` | Alerts, collapsed sections, diagrams and maps, each rendered next to the Markdown that produces it | Written for the kit; the rendered result and its code block stay identical. |
| `docs/LEGACY-COVERAGE.md` | Where each othneildrew and iuricode pattern lives in the kit | One row per pattern; no empty cell. Update it when a block or template it names changes. |
| `THIRD_PARTY_NOTICES.md` | Licence notices for adapted material | Keep in step with what the blocks adapt. |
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
  Never `style`, `class`, `id`, `<script>` or `<iframe>`. Full-track files follow the overrides in `blocks/INDEX.md`.
- Wording in public files: plain statements. Do not use fast, powerful, seamless, robust, modern, simple, easy,
  revolutionary, blazing or cutting-edge as claims. No emoji in headings, no exclamation marks, no "Welcome to".
- Output pasted into any README or DECISIONS.md must come from a run you observed.
- No email address in any file (commit identities aside). Where a source shows one, write the `EMAIL` or `{{contact_email}}` placeholder.
- All files in English, LF line endings (`.gitattributes`).

## Off limits

- Do not add a runtime dependency to `scripts/check.mjs` or to the examples.
- Do not add images that are not committed to the repository, or hotlinked widgets other than badges and, for full-track files, the hosts in override 3 of `blocks/INDEX.md`.
  A new host goes on that list, in `WIDGET_URLS` of `scripts/check.mjs` and in `docs/RENDERING.md`, in one pull request.
- Do not raise a cap to make the check pass. Change the content, or change the cap in `blocks/INDEX.md` and in every file that mirrors it (the template headers, `agent/COMPOSE.md`, `scripts/check.mjs`) in a separate pull request that says why.

## Pull requests

One concern per pull request. Say which cap or rule it touches, and paste the output of the four commands above.
