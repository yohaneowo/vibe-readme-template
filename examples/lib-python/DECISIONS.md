# How README.md was composed

Composed by following `agent/COMPOSE.md` v0.1 with KIT set to the repository root (`../..`).
The repository is this directory. Files above it that apply here are named with `../../`.

## FACTS

| Claim | Source |
| --- | --- |
| Name is `vercmp` | pyproject.toml:6 |
| Purpose: parse, compare, bump and format MAJOR.MINOR.PATCH version strings | pyproject.toml:8, vercmp.py:1 |
| Install command: `python -m pip install .` (setuptools build backend) | pyproject.toml:1-3 |
| Run command: import `compare` and `bump` from `vercmp` | vercmp.py:11 (`__all__`) |
| Verify command: `python -m unittest` (standard library discovery of `test_*.py`) | test_vercmp.py |
| Runtime: Python >= 3.10 | pyproject.toml:9 |
| License: MIT; copyright holder yohaneowo | pyproject.toml:10, ../../LICENSE:1-3 |
| CI workflow: `check.yml` runs `python -m unittest` here on Python 3.10 and 3.13 | ../../.github/workflows/check.yml |
| Docs URL: none | no docs/ directory, no URL in pyproject.toml |
| Version source: pyproject.toml `version` 0.1.0; not published to a registry from this repo | pyproject.toml:7, no publish workflow |
| Logo and screenshot files: none | no image files in this directory |
| Runtime components: 1 module (`vercmp.py`) | pyproject.toml:12-13 |
| Git remote: none configured; repository URL taken from the kit's README | ../../README.md reference list |
| AGENTS.md nearest to this directory: the root one | ../../AGENTS.md |
| Capabilities: parse, compare, bump, format (4) | vercmp.py:25, vercmp.py:33, vercmp.py:39, vercmp.py:21 |
| Limitation: no pre-release or build suffixes | vercmp.py:3, test_vercmp.py:12 |

## Decision table

| Block | In or out | Fact that decides it |
| --- | --- | --- |
| hero | in, text-only | No logo or banner file |
| badges | in, CI and License | check.yml runs this directory's tests; ../../LICENSE exists. No registry package, so no version badge |
| quickstart | in, core default | An install and a run command; no MCP server or Docker file |
| demo | out | No screenshot, GIF or recording file |
| features | in, capability-table | Four distinct capabilities; no maturity level per capability, so no status column |
| architecture | out | One module |
| compat | in, target-table | The CI matrix declares two Python versions |
| callouts | out | No fact needs to interrupt the reader |
| credits | out | No CITATION.cff, funding file or upstream work |

## Output observed

`python -m pip install .` was run in a fresh virtual environment on Python 3.11.0 (Windows). The import line and
the Usage snippet were run from outside this directory, so they used the installed package. `python -m unittest`
was run in this directory and passed 6 tests.

## Not confirmed by running

- Python 3.10 and 3.13, the CI matrix, were not run here.
- The CI badge and issue URLs point at the published repository, which did not exist when this file was written.

## Removed from an old README

Nothing. There was no README before.
