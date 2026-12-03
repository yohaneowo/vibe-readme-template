<div align="center">

<!-- block:hero · default is text-only. Use a blocks/hero.md variant only if a logo or banner file exists in the repo. -->
# vercmp

**A Python library that parses, compares, bumps and formats MAJOR.MINOR.PATCH version strings.**

[Quickstart][quickstart] · [Report a bug][issues]

<!-- block:badges · max 4, one row. Each reports a live fact about this repo. Delete any you cannot back. -->
[![CI][ci-badge]][ci-url]
[![License][license-badge]][license-url]

</div>

## What it does

- Parses `1.2.3` and `v1.2.3` into a `Version` tuple and rejects other forms with `ValueError`.
- Compares two version strings numerically, so `1.10.0` is higher than `1.9.0`.
- Bumps the major, minor or patch part and resets the parts after it to zero.

Pre-release and build suffixes such as `1.2.3-rc.1` are not supported.

## Quickstart

Requires Python 3.10 or later.

**Run it yourself**

```sh
python -m pip install .
python -c "from vercmp import compare, bump; print(compare('1.10.0', '1.9.0')); print(bump('1.2.3', 'minor'))"
```

The second command prints:

```text
1
1.3.0
```

**Or hand it to a coding agent**

<!-- block:quickstart · swap in an MCP or CLI variant from blocks/quickstart.md only if the repo ships one. -->
Paste this into Claude Code, Codex, Cursor or another coding agent:

```text
Clone https://github.com/yohaneowo/vibe-readme-template and set it up. Run the Quickstart
in examples/lib-python/README.md and show me the output of `python -m unittest`.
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
| Python, tested in CI | 3.10 and 3.13 | [`check.yml`][workflow] |

## Status

Version 0.1.0 (pyproject.toml). A fixture of the vibe-readme-template kit; its tests run in the kit's CI workflow.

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
[tests]: test_vercmp.py
[pyproject]: pyproject.toml
[workflow]: ../../.github/workflows/check.yml
[agents]: ../../AGENTS.md
[decisions]: DECISIONS.md
[ci-badge]: https://github.com/yohaneowo/vibe-readme-template/actions/workflows/check.yml/badge.svg
[ci-url]: https://github.com/yohaneowo/vibe-readme-template/actions/workflows/check.yml
[license-badge]: https://img.shields.io/github/license/yohaneowo/vibe-readme-template
[license-url]: ../../LICENSE
