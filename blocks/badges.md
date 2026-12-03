# badges

## variant: library

````markdown
<!-- block:badges · library -->
[![CI][ci-badge]][ci-url]
[![Version][version-badge]][version-url]
[![License][license-badge]][license-url]
<!-- slot: npm: version_badge_url = https://img.shields.io/npm/v/NAME, version_url = https://www.npmjs.com/package/NAME -->
<!-- slot: PyPI: version_badge_url = https://img.shields.io/pypi/v/NAME, version_url = https://pypi.org/project/NAME/ -->
````

Replaces the core badges marker and the badge lines below it.
Uses the reference definitions already in the core template.

## variant: app-service

````markdown
<!-- block:badges · app or service -->
[![CI][ci-badge]][ci-url]
[![Release][release-badge]][release-url]
[![License][license-badge]][license-url]

[release-badge]: https://img.shields.io/github/v/release/{{owner}}/{{repo}}
[release-url]: {{repo_url}}/releases/latest
````

Replaces the core badges marker and the badge lines below it.
Delete the `version-badge` and `version-url` definitions from the core reference list.

## variant: research

````markdown
<!-- block:badges · research -->
[![CI][ci-badge]][ci-url]
[![DOI][doi-badge]][doi-url]
[![License][license-badge]][license-url]

[doi-badge]: https://zenodo.org/badge/DOI/{{doi}}.svg
[doi-url]: https://doi.org/{{doi}}
````

Replaces the core badges marker and the badge lines below it.
Take the DOI from CITATION.cff or from the archive record linked in the repository.
Delete the `version-badge` and `version-url` definitions from the core reference list.
