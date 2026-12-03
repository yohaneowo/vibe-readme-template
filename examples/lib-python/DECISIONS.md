# How README.md was composed

Composed by following `agent/COMPOSE.md` v0.1 and `templates/README.core.md` v0.1 with KIT set to the repository root (`../..`).
The result was written to README.draft.md, checked with `node ../../scripts/check.mjs --readme README.draft.md`
(observed: `check: 1 file read, 0 failures`), and then moved to README.md with `mv README.draft.md README.md`.
The repository is this directory. Files above it that apply here are named with `../../`.

## FACTS

| Claim | Source |
| --- | --- |
| Name is `vercmp` | pyproject.toml:6 |
| Purpose: parse, compare, bump and format MAJOR.MINOR.PATCH version strings | pyproject.toml:8, vercmp.py:1 |
| Install command: `python -m pip install .` in this directory, after `cd examples/lib-python` from the root of a clone of the kit | observed: `python -m pip install .` run in examples/lib-python ended with `Successfully installed vercmp-0.1.0` (setuptools backend, pyproject.toml:1-3) |
| Run command: import `compare` and `bump` from `vercmp` | vercmp.py:11 (`__all__`) |
| Quickstart command `python -c "from vercmp import compare, bump; print(compare('1.10.0', '1.9.0')); print(bump('1.2.3', 'minor'))"` | observed: run in examples/lib-python, printed `1` and `1.3.0` |
| Verify command: `python -m unittest` in this directory (standard library discovery of `test_*.py`) | ../../.github/workflows/check.yml:37-38 |
| Runtime: Python >= 3.10 | pyproject.toml:9 |
| License: MIT; copyright holder yohaneowo | pyproject.toml:10, ../../LICENSE:1-3 |
| CI workflow: `check.yml` is configured to run `python -m unittest` here on Python 3.10 and 3.13 | ../../.github/workflows/check.yml:30, :38 |
| Docs URL: none | no docs/ directory, no URL in pyproject.toml |
| Version source: pyproject.toml `version` 0.1.0. The repository has no verifiable package-publishing source | pyproject.toml:7; no publish workflow, no registry URL in pyproject.toml |
| Logo and screenshot files: none | no image files in this directory |
| Runtime components: 1 module (`vercmp.py`) | pyproject.toml:12-13 |
| Git remote: none configured; repository URL taken from the kit's README | ../../README.md reference list |
| AGENTS.md nearest to this directory: the root one | ../../AGENTS.md |
| Capabilities: parse, compare, bump, format (4) | vercmp.py:25, vercmp.py:33, vercmp.py:39, vercmp.py:21 |
| Limitation: no pre-release or build suffixes | vercmp.py:3, test_vercmp.py:12 |

## Decision table

| Block | In or out | Fact that decides it |
| --- | --- | --- |
| hero | in, core default (text-only) | No logo or banner file |
| badges | in, core default with the Version line deleted | check.yml runs this directory's tests; ../../LICENSE exists. No package-publishing source, so no version badge |
| quickstart | in, core default (README.core.md v0.1) | An install and a run command, both observed; no MCP server or Docker file |
| demo | out | No screenshot, GIF or recording file |
| features | in, capability-table, inserted at the optional-block line (1st of 2) | Four distinct capabilities; no maturity level per capability, so no status column |
| architecture | out | One module |
| compat | in, target-table, inserted after features (2nd of 2) | The CI matrix declares two Python versions |
| callouts | out | No fact needs to interrupt the reader |
| credits | out | No CITATION.cff, funding file or upstream work |

## Output observed

On 2026-12-03, the Quickstart was run as written from the root of a fresh clone of the kit, in a fresh virtual
environment on Python 3.11.0 (Windows): `python -m pip install .` and the `python -c` line ran in this directory.
The Usage snippet was run from outside this directory, so it used the installed package.
`python -m unittest` was run in this directory and passed 6 tests.

## Not confirmed by running

- Python 3.10 and 3.13, the CI matrix, were not run here.
- The CI badge and issue URLs point at the published repository, which did not exist when this file was written.
- No CI run exists yet, so the Compatibility table says "configured in CI", not "tested in CI".

## Removed from an old README

Nothing. There was no README before.
