<!-- README.core.md v0.1 · project track. Fill every double-brace slot; delete every "slot:" comment; keep "block:" markers. -->
<!-- Caps: 4 badges · 1 hero image · 3 optional blocks (blocks/INDEX.md) · 180 lines after assembly. -->

<div align="center">

<!-- block:hero · default is text-only. Use a blocks/hero.md variant only if a logo or banner file exists in the repo. -->
# {{project_name}}

**{{one_sentence}}**
<!-- slot: one_sentence = what it is, who it is for, the one thing it does. No adjective you cannot measure. -->

[Quickstart][quickstart] · [Docs][docs] · [Changelog][changelog] · [Report a bug][issues]

<!-- block:badges · max 4, one row. Each reports a live fact about this repo. Delete any you cannot back. -->
[![CI][ci-badge]][ci-url]
[![Version][version-badge]][version-url]
[![License][license-badge]][license-url]

</div>

<!-- block:demo · one screenshot, GIF or terminal capture committed to this repo. None exists? Delete this line. -->

## What it does

<!-- slot: 3 to 5 bullets. Each names a capability a reader can find in the code or docs. Nothing planned. -->
- {{capability_1}}
- {{capability_2}}
- {{capability_3}}

## Quickstart

<!-- slot: runtime_and_version comes from the manifest or toolchain file, not from memory. -->
Requires {{runtime_and_version}}.

**Run it yourself**

```sh
{{install_command}}
{{run_command}}
```

<!-- slot: expected_output = output copied from a real run, 6 lines at most. Not observed? Delete this part. -->
You should see:

```text
{{expected_output}}
```

**Or hand it to a coding agent**

<!-- block:quickstart · swap in an MCP or CLI variant from blocks/quickstart.md only if the repo ships one. -->
Paste this into Claude Code, Codex, Cursor or another coding agent:

```text
Clone {{repo_url}} and set it up. Read AGENTS.md first, then run the Quickstart
in README.md and show me the output of `{{verify_command}}`.
```
<!-- slot: drop "Read AGENTS.md first, then" when the repo has no AGENTS.md. -->

## Usage

<!-- slot: one runnable example of the most common task, taken from examples/ or tests/. -->
```{{lang}}
{{usage_example}}
```

More examples: [`examples/`][examples] · Full reference: [docs][docs]

<!-- block:features · block:architecture · block:compat · block:callouts — optional, max 3, only if INDEX.md justifies. -->

## Status

<!-- slot: one line. Maturity, what is supported, what is not. Source: tags, CI matrix, CHANGELOG. -->
{{status_line}}

## Where things live

<!-- slot: delete every row whose target does not exist. Never link to a missing file. -->
| You want to | Go to |
| --- | --- |
| Read the full documentation | [Docs][docs] |
| Build, test or change the code | [CONTRIBUTING.md][contributing] |
| Point a coding agent at this repo | [AGENTS.md][agents] |
| Report a vulnerability | [SECURITY.md][security] |
| See what changed | [CHANGELOG.md][changelog] |

## Contributing

Issues and pull requests are welcome. Setup, tests and conventions are in [CONTRIBUTING.md][contributing].

<!-- block:credits · optional. -->

## License

[{{license_name}}][license-url] © {{copyright_holder}}

<!-- Reference links: every URL in this file is declared once, here. -->
[quickstart]: #quickstart
[docs]: {{docs_url}}
[examples]: examples/
[issues]: {{repo_url}}/issues/new/choose
[changelog]: CHANGELOG.md
[contributing]: CONTRIBUTING.md
[agents]: AGENTS.md
[security]: SECURITY.md
[ci-badge]: {{repo_url}}/actions/workflows/{{ci_workflow_file}}/badge.svg
[ci-url]: {{repo_url}}/actions/workflows/{{ci_workflow_file}}
[version-badge]: {{version_badge_url}}
[version-url]: {{version_url}}
[license-badge]: https://img.shields.io/github/license/{{owner}}/{{repo}}
[license-url]: LICENSE
