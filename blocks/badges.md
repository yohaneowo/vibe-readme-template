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

## variant: project-shields

````markdown
<!-- block:badges · project shields -->
[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![License][license-shield]][license-url]
[![LinkedIn][linkedin-shield]][linkedin-url]

[contributors-shield]: https://img.shields.io/github/contributors/{{owner}}/{{repo}}.svg?style=for-the-badge
[contributors-url]: {{repo_url}}/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/{{owner}}/{{repo}}.svg?style=for-the-badge
[forks-url]: {{repo_url}}/network/members
[stars-shield]: https://img.shields.io/github/stars/{{owner}}/{{repo}}.svg?style=for-the-badge
[stars-url]: {{repo_url}}/stargazers
[issues-shield]: https://img.shields.io/github/issues/{{owner}}/{{repo}}.svg?style=for-the-badge
[issues-url]: {{repo_url}}/issues
[license-shield]: https://img.shields.io/github/license/{{owner}}/{{repo}}.svg?style=for-the-badge
[license-url]: {{license_file}}
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://linkedin.com/in/{{linkedin_username}}
````

Full track only: six badges, and forks, stars and LinkedIn are not health facts. Goes above the hero.
Delete the core `ci-badge`, `version-badge` and `license-badge` definitions that are no longer used.
LinkedIn is a contact badge: its URL points at the owner's profile, not at the repository (agent/COMPOSE.md rule 16).

## variant: repo-stats

````markdown
<!-- block:badges · repository statistics -->
![GitHub repo size][repo-size-badge]
![GitHub language count][lang-count-badge]
![GitHub forks][repo-forks-badge]
![GitHub open issues][open-issues-badge]
![GitHub open pull requests][open-prs-badge]

[repo-size-badge]: https://img.shields.io/github/repo-size/{{owner}}/{{repo}}?style=for-the-badge
[lang-count-badge]: https://img.shields.io/github/languages/count/{{owner}}/{{repo}}?style=for-the-badge
[repo-forks-badge]: https://img.shields.io/github/forks/{{owner}}/{{repo}}?style=for-the-badge
[open-issues-badge]: https://img.shields.io/github/issues/{{owner}}/{{repo}}?style=for-the-badge
[open-prs-badge]: https://img.shields.io/github/issues-pr/{{owner}}/{{repo}}?style=for-the-badge
````

Full track only: five badges, shown as images without links. Goes under the title.

## variant: community

````markdown
<!-- block:badges · community -->
[![License][license-color-badge]][license-url]
[![Stars][stars-color-badge]][stars-link]
[![Forks][forks-color-badge]][forks-link]
[![PRs welcome][prs-welcome-badge]][contributing]

[license-color-badge]: https://img.shields.io/github/license/{{owner}}/{{repo}}?style=for-the-badge&color={{badge_color}}
[license-url]: {{license_file}}
[stars-color-badge]: https://img.shields.io/github/stars/{{owner}}/{{repo}}?style=for-the-badge&color={{badge_color}}
[stars-link]: {{repo_url}}/stargazers
[forks-color-badge]: https://img.shields.io/github/forks/{{owner}}/{{repo}}?style=for-the-badge&color={{badge_color}}
[forks-link]: {{repo_url}}/network/members
[prs-welcome-badge]: https://img.shields.io/badge/PRs-welcome-{{badge_color}}?style=for-the-badge
[contributing]: CONTRIBUTING.md
````

Full track only (stars, forks and a static badge). One `badge_color` hex value, without `#`, for the whole row.
The PRs-welcome badge links CONTRIBUTING.md: use it only when that file exists. In the source the row sits inside
the centered header, between the tagline and the nav row: `hero · centered title and nav row`.
