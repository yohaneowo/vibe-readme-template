<div align="center">

<!-- block:hero · the core text is the default variant (text-only). A blocks/hero.md variant replaces everything from this marker through the nav-link row; use one only if a logo or banner file exists in the repo. -->
# vercmp

**A Python library that parses, compares, bumps and formats MAJOR.MINOR.PATCH version strings.**

[Quickstart][quickstart] · [Report a bug][issues]

<!-- block:badges · the core lines are the default variant. A blocks/badges.md variant replaces this marker and the badge lines. Max 4, one row. Each reports a live fact about this repo. Delete any you cannot back. -->
[![CI][ci-badge]][ci-url]
[![License][license-badge]][license-url]

</div>

## What it does

- Parses `1.2.3` and `v1.2.3` into a `Version` tuple and rejects other forms with `ValueError`.
- Compares two version strings numerically, so `1.10.0` is higher than `1.9.0`.
- Bumps the major, minor or patch part and resets the parts after it to zero.

Pre-release and build suffixes such as `1.2.3-rc.1` are not supported.

## Quickstart

<!-- block:quickstart · the core text down to the next heading is the default variant. A blocks/quickstart.md variant replaces everything from this marker to the next heading. -->
Requires Python 3.10 or later.

**Run it yourself**

This project is the `examples/lib-python` folder of the kit. From the root of a clone of the kit:

```sh
cd examples/lib-python
python -m pip install .
python -c "from vercmp import compare, bump; print(compare('1.10.0', '1.9.0')); print(bump('1.2.3', 'minor'))"
```

The last command prints:

```text
1
1.3.0
```

**Or hand it to a coding agent**

Paste this into Claude Code, Codex, Cursor or another coding agent:

```text
Clone https://github.com/yohaneowo/vibe-readme-template and set it up. If the repo has an AGENTS.md, read it first.
Then run the Quickstart in examples/lib-python/README.md from the clone root and show me the output of `python -m unittest` run in examples/lib-python.
```

## Usage

```python
from vercmp import bump, parse

version = parse("v4.5.6")
print(version.major, str(version))  # 4 4.5.6
print(bump("1.2.3", "major"))       # 2.0.0
```

More examples: [`test_vercmp.py`][tests]

<!-- block:features · capabilities -->
## Features

| Capability | Where it lives |
| --- | --- |
| Parse a version string | `vercmp.parse` |
| Compare two versions | `vercmp.compare` |
| Bump one part | `vercmp.bump` |
| Format a version | `str(vercmp.Version)` |

<!-- block:compat · targets -->
## Compatibility

| Target | Versions | Source |
| --- | --- | --- |
| Python, declared | 3.10 or later | [`pyproject.toml`][pyproject] |
| Python, configured in CI | 3.10 and 3.13 | [`check.yml`][workflow] |

## Status

Version 0.1.0 (pyproject.toml). A fixture of the vibe-readme-template kit; its tests are configured in the kit's CI workflow.

## Where things live

| You want to | Go to |
| --- | --- |
| Point a coding agent at this repo | [AGENTS.md][agents] |
| See how this README was composed | [DECISIONS.md][decisions] |

## Contributing

Issues and pull requests are welcome. Rules for changes are in [AGENTS.md][agents].

## License

[MIT][license-url] © yohaneowo

<!-- Reference links: every Markdown link URL in this file is declared once, here. -->
[quickstart]: #quickstart
[issues]: https://github.com/yohaneowo/vibe-readme-template/issues/new/choose
[tests]: test_vercmp.py
[pyproject]: pyproject.toml
[workflow]: ../../.github/workflows/check.yml
[agents]: ../../AGENTS.md
[decisions]: DECISIONS.md
[ci-badge]: https://github.com/yohaneowo/vibe-readme-template/actions/workflows/check.yml/badge.svg
[ci-url]: https://github.com/yohaneowo/vibe-readme-template/actions/workflows/check.yml
[license-badge]: https://img.shields.io/github/license/yohaneowo/vibe-readme-template
[license-url]: ../../LICENSE
