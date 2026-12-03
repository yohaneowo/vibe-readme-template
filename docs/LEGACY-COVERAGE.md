# Coverage of the othneildrew and iuricode templates

One row per pattern in [othneildrew/Best-README-Template][othneil] at commit `fc444eb7b04b2e4863f6080b1507a219e95103fa`
(files `README.md`, `BLANK_README.md`) and [iuricode/readme-template][iuri] at commit `6b590c0aec422ef119d2448a223249d6c4461cf9`
(files `README.md`, `perfil/`, `repositorio/`, `badges-shields/`, `cards-status/`, `avancado/`), read on 2026-12-03.
"In the kit" names the block and variant (`block · variant`), the template or the file that gives the same result in the same way.
Full-track blocks and variants are used with `templates/README.full.md`, `templates/README.full-tasks.md` or `templates/PROFILE.full.md`.

## othneildrew/Best-README-Template

| # | Source file | Pattern | In the kit |
| --- | --- | --- | --- |
| 1 | README.md, BLANK_README.md | `<a id="readme-top"></a>` anchor at the top of the file | `back-to-top · readme-top-anchor`; `templates/README.full.md` |
| 2 | README.md, BLANK_README.md | `<p align="right">(<a href="#readme-top">back to top</a>)</p>` at the end of each section | `back-to-top · readme-top-anchor`; `templates/README.full.md` |
| 3 | README.md, BLANK_README.md | Instruction comments and section-label comments such as `<!-- PROJECT SHIELDS -->` | `<!-- slot: -->` comments and `<!-- block:<id> -->` markers in every template |
| 4 | README.md, BLANK_README.md | Six for-the-badge shields: contributors, forks, stars, issues, license, LinkedIn, reference-style | `badges · project-shields`; `templates/README.full.md`; `docs/BADGE-CATALOG.md`, "Repository badges" |
| 5 | README.md, BLANK_README.md | Centered logo linked to the repository, 80 by 80 | `hero · centered-logo-links` |
| 6 | README.md, BLANK_README.md | Centered `<h3>` title and `<p>` description | `hero · centered-logo-links` |
| 7 | README.md, BLANK_README.md | Bold "Explore the docs »" link | `hero · centered-logo-links` |
| 8 | README.md, BLANK_README.md | View Demo · Report Bug · Request Feature links with issue labels and templates | `hero · centered-logo-links` |
| 9 | README.md, BLANK_README.md | Collapsible table of contents: `<details>` with nested `<ol>` and `<ul>` | `toc · collapsible` |
| 10 | README.md, BLANK_README.md | "About The Project" with a linked screenshot | `about · screenshot-and-reasons` |
| 11 | README.md | "Here's why:" list of reasons | `about · screenshot-and-reasons` |
| 12 | BLANK_README.md | Placeholder names to search and replace (`github_username`, `repo_name`, `project_title`, ...) | Double-brace slots in `templates/README.full.md` (`{{owner}}`, `{{repo}}`, `{{project_name}}`, ...) |
| 13 | README.md, BLANK_README.md | "Built With": a list of eight linked for-the-badge technology badges | `built-with · badge-list`; `docs/BADGE-CATALOG.md`, "Built With" |
| 14 | README.md, BLANK_README.md | "Getting Started" introduction | `quickstart · getting-started` |
| 15 | README.md, BLANK_README.md | "Prerequisites" list with an install command under each item | `quickstart · getting-started` |
| 16 | README.md, BLANK_README.md | "Installation" numbered steps with code: setup, clone, install, configure, `git remote set-url` | `quickstart · getting-started` |
| 17 | README.md, BLANK_README.md | "Usage" paragraph and "For more examples, please refer to the Documentation" | Usage section of `templates/README.full.md`; Usage section of `templates/README.core.md` |
| 18 | README.md, BLANK_README.md | "Roadmap" checklist with nested items and a link to the open issues | `roadmap · checklist` |
| 19 | README.md, BLANK_README.md | "Contributing" paragraph and five numbered fork, branch, commit, push, pull-request steps | `contributing · fork-steps` |
| 20 | README.md, BLANK_README.md | "Top contributors" image from contrib.rocks, linked to the contributors graph | `credits · top-contributors-image` |
| 21 | README.md, BLANK_README.md | "License": "Distributed under ... See `LICENSE.txt` for more information." | License section of `templates/README.full.md` |
| 22 | README.md, BLANK_README.md | "Contact": name, social handle, email, project link | `contact · name-handle-link` |
| 23 | README.md, BLANK_README.md | "Acknowledgments": a list of linked resources | `credits · resource-list` |
| 24 | README.md, BLANK_README.md | Reference-style link and image definitions at the bottom of the file | Rule 7 of `blocks/INDEX.md`; the reference list of every template |
| 25 | BLANK_README.md | Comment pointing to a larger list of ready-made badges | `docs/BADGE-CATALOG.md` |

## iuricode/readme-template

| # | Source file | Pattern | In the kit |
| --- | --- | --- | --- |
| 26 | README.md | Centered header: title with an emoji, bold tagline and a second line | `hero · text-only` (the core default); emoji in the heading on request (rule 11 of `blocks/INDEX.md`) |
| 27 | README.md | Coloured for-the-badge row: license, stars, forks, PRs welcome | `badges · community`; `docs/BADGE-CATALOG.md`, "Repository badges" |
| 28 | README.md | Row of navigation links separated by " · " | Nav-link row of `hero · text-only` and of `templates/README.core.md` |
| 29 | README.md | `---` rule between parts of the page | GFM Markdown (rule 8 of `blocks/INDEX.md`); used in `profile · greeting-emoji` and `templates/PROFILE.full.md` |
| 30 | README.md | "What you find here" table: folder, purpose, result | "Where things live" table of `templates/README.core.md` |
| 31 | README.md | "How to use" numbered steps | Numbered Installation steps of `quickstart · getting-started` |
| 32 | README.md | TIP alert | `callouts · tip` |
| 33 | README.md | Tables listing the templates with a link and a style each | "Where things live" table of `templates/README.core.md`; `features · capability-table` |
| 34 | README.md | Folder tree with comments in a `text` code block | `architecture · directory-map` |
| 35 | README.md | Contributing paragraph linking CONTRIBUTING.md | Contributing section of `templates/README.core.md`; `contributing · invitation` |
| 36 | README.md | License line linking the licence file | License section of `templates/README.core.md` |
| 37 | README.md | Credits: list of linked projects and a note on the licence of adapted content | `credits · resource-list`; `credits · acknowledgments` |
| 38 | repositorio/exemplo-01.md | Plain `# Project name` title and a comment saying what to replace | `hero · title-only`; header comments of `templates/README.full-tasks.md` |
| 39 | repositorio/exemplo-01.md | Five unlinked for-the-badge badges: repo size, language count, forks, open issues, open pull requests | `badges · repo-stats`; `docs/BADGE-CATALOG.md`, "Repository badges" |
| 40 | repositorio/exemplo-01.md | Project image as `<img src alt>` | `demo · html-image` |
| 41 | repositorio/exemplo-01.md | Blockquote introduction of two or three lines | `about · blockquote-intro` |
| 42 | repositorio/exemplo-01.md | "Adjustments and improvements" task checklist with a lead sentence | `roadmap · task-checklist` |
| 43 | repositorio/exemplo-01.md | "Prerequisites" list: runtime, operating system, documentation read | `quickstart · per-os-install` |
| 44 | repositorio/exemplo-01.md | "Installing" with separate Linux and macOS (`bash`) and Windows (`powershell`) code blocks | `quickstart · per-os-install` |
| 45 | repositorio/exemplo-01.md | "Using" with a usage code block | `quickstart · per-os-install` |
| 46 | repositorio/exemplo-01.md | Five numbered contributing steps and a link to GitHub's guide on creating a pull request | `contributing · fork-steps-docs-link` |
| 47 | repositorio/exemplo-01.md | Contributors as an HTML table of avatars from `github.com/<login>.png` with names in `<sub><b>` | `credits · avatar-table` |
| 48 | repositorio/exemplo-01.md | "Be one of the contributors" with a link to CONTRIBUTING.md | `contributing · invitation` |
| 49 | repositorio/exemplo-01.md | License line naming the licence and linking the file | License section of `templates/README.full-tasks.md` |
| 50 | repositorio/exemplo-01.md | Emoji at the start of section headings | `templates/README.full-tasks.md`, `quickstart · per-os-install` and the profile variants; kept only when the user asks (rule 11 of `blocks/INDEX.md`) |
| 51 | perfil/exemplo-01.md | Illustration floated right, `<img align="right" width="400">` | `profile · illustration-intro`. The illustration is a file committed to the profile repository; the source hotlinks a file from another account's repository, which no allow-list host covers |
| 52 | perfil/exemplo-01.md | `<p align="left">` paragraphs: introduction, languages, tools, contact prompt, with emoji | `profile · illustration-intro` |
| 53 | perfil/exemplo-01.md | Linked flat-square contact badges in HTML: Gmail, LinkedIn, WhatsApp, Facebook, Instagram | `profile · contact-badges-html`; `docs/BADGE-CATALOG.md`, "Profile contact badges" |
| 54 | perfil/exemplo-02.md | Introduction written as JavaScript classes in a `js` code block | `profile · code-intro` |
| 55 | perfil/exemplo-03.md | Stats card floated right, with custom title, text, icon and background colours | `profile · stats-beside-intro`. Host changed from the source's public github-readme-stats instance, which was paused (HTTP 503, DEPLOYMENT_PAUSED) on 2026-12-03, to `github-stats-extended.vercel.app`; parameters unchanged |
| 56 | perfil/exemplo-03.md | `### Hello, my name is` heading, static "Overview" badge, `<p>` line on work and stack | `profile · stats-beside-intro`; `docs/BADGE-CATALOG.md`, "Repository badges" (static label and message) |
| 57 | perfil/exemplo-04.md | Work experience: organisation logo from `github.com/<org>.png` floated left, role, company and type, technologies, featured projects, LinkedIn closing line | `profile · work-experience` |
| 58 | perfil/exemplo-05.md | Greeting heading with emoji, introduction, 🔭 project line, 💬 contact line, `---` | `profile · greeting-emoji` |
| 59 | perfil/exemplo-05.md | Skill icons: `<code><img height="32">` from github/explore at a pinned commit | `profile · skill-icons`; `docs/BADGE-CATALOG.md`, "Skill icon topics" |
| 60 | perfil/exemplo-05.md | "GitHub Stats" section with a stats card | `stats-cards · stats-card`; `templates/PROFILE.full.md`. Host changed from the paused github-readme-stats public instance to `github-stats-extended.vercel.app` |
| 61 | perfil/exemplo-06.md | Visitor counter image at the top (komarev.com) | `stats-cards · visitor-counter` |
| 62 | perfil/exemplo-06.md | "About me" bullets that start with emoji | `profile · about-bullets` |
| 63 | perfil/exemplo-06.md | Skills as flat dark-grey badges in bold-labelled groups | `profile · skill-badges-grouped`; `docs/BADGE-CATALOG.md`, "Profile skill badges" |
| 64 | perfil/exemplo-06.md | Stats card with the dracula theme in `<a><img height="180"></a>` | `stats-cards · stats-card-html`. Host changed from the paused github-readme-stats public instance to `github-stats-extended.vercel.app` |
| 65 | perfil/exemplo-06.md | "Where to find me": LinkedIn and email badges and a social-style followers badge | `profile · contact-badges`; `docs/BADGE-CATALOG.md`, "Profile contact badges" |
| 66 | perfil/exemplo-07.md | Table of three cards side by side: stats, top languages, streak | `stats-cards · dashboard-table`. Stats and top-language cards moved from the paused github-readme-stats public instance to `github-stats-extended.vercel.app`; the streak card keeps `streak-stats.demolab.com` |
| 67 | perfil/exemplo-07.md | Centered `<h3>` "Profile visitors" heading and a centered visitor counter | `stats-cards · visitor-counter-centered` |
| 68 | perfil/ | Seven profile styles, one file each | `templates/PROFILE.full.md`, with the sections of each style listed in its header |
| 69 | badges-shields/readme.md | How to use: take the URL, write `<img src>` or `![image]()` | `docs/BADGE-CATALOG.md`, "How to use" |
| 70 | badges-shields/readme.md | Note on logos removed from Simple Icons | `docs/BADGE-CATALOG.md`, note under "How to use" |
| 71 | badges-shields/readme.md | Menu of in-page links | `toc · link-list`; `docs/BADGE-CATALOG.md`, "Contents" |
| 72 | badges-shields/readme.md | Contact badges, 6 | `docs/BADGE-CATALOG.md`, "Contact" |
| 73 | badges-shields/readme.md | Social badges, 13 | `docs/BADGE-CATALOG.md`, "Social" |
| 74 | badges-shields/readme.md | Blog badges, 6 | `docs/BADGE-CATALOG.md`, "Blog" |
| 75 | badges-shields/readme.md | Streaming badges, 6 | `docs/BADGE-CATALOG.md`, "Streaming" |
| 76 | badges-shields/readme.md | IDE badges, 3 | `docs/BADGE-CATALOG.md`, "IDEs" |
| 77 | badges-shields/readme.md | Skill badges, 97 | `docs/BADGE-CATALOG.md`, "Skills" |
| 78 | badges-shields/readme.md | Game badges, 7 | `docs/BADGE-CATALOG.md`, "Games" |
| 79 | badges-shields/readme.md | Badge styles: flat, flat-square, plastic, for-the-badge, social | `docs/BADGE-CATALOG.md`, "Badge styles" |
| 80 | badges-shields/readme.md | Link to the Shields project | `docs/BADGE-CATALOG.md`, link to Shields.io under "How to use" |
| 81 | cards-status/readme.md | Linked stats card: copy, then replace the user name | `stats-cards · stats-card`. Host changed from the paused github-readme-stats public instance to `github-stats-extended.vercel.app` |
| 82 | cards-status/readme.md | Icons on the stats card with `show_icons=true` | `stats-cards · stats-card` (set in the snippet); `docs/BADGE-CATALOG.md`, card parameters |
| 83 | cards-status/readme.md | Top-languages card, compact layout, `hide=html` | `stats-cards · top-languages`. Host changed as in row 81 |
| 84 | cards-status/readme.md | Top-languages card without hidden languages | `stats-cards · top-languages` (the snippet hides none; the note shows `hide=`) |
| 85 | cards-status/readme.md | Eleven themes, each shown on both cards | `docs/BADGE-CATALOG.md`, "Stats card themes"; `theme=` slot in every stats-cards variant. Host changed as in row 81; GitHub-Stats-Extended lists the same theme names |
| 86 | cards-status/readme.md | Link from each card to the stats project | `stats-cards · stats-card` and `· top-languages` link to GitHub-Stats-Extended, the project that now serves the card |
| 87 | avancado/readme.md | Alerts of all five types: NOTE, TIP, IMPORTANT, WARNING, CAUTION | `callouts · preview-note` (NOTE), `· tip`, `· important`, `· breaking-change` (WARNING), `· security-note` (CAUTION) |
| 88 | avancado/readme.md | Collapsed section with a heading and code inside, blank lines around the content | `callouts · collapsed-section`; `callouts · faq` |
| 89 | avancado/readme.md | Mermaid flowchart in a fenced `mermaid` block | `architecture · mermaid` |
| 90 | avancado/readme.md | GeoJSON map in a fenced `geojson` block | `map · geojson` |
| 91 | avancado/readme.md | TopoJSON map in a fenced `topojson` block | `map · topojson` |

## Section sets

| Source layout | Template |
| --- | --- |
| othneildrew `README.md` and `BLANK_README.md`: anchor, shields, logo header, table of contents, About, Built With, Getting Started, Usage, Roadmap, Contributing with top contributors, License, Contact, Acknowledgments, back-to-top links | `templates/README.full.md` |
| iuricode `repositorio/exemplo-01.md`: title, statistics badges, image, intro, task list, Prerequisites, Installing, Using, Contributing, Collaborators, Be one of the contributors, License | `templates/README.full-tasks.md` |
| iuricode `perfil/exemplo-01.md` to `exemplo-07.md` | `templates/PROFILE.full.md` |

## Wording

Section text is written in the kit's wording rules. Example content in the sources (sample companies, sample badges, sample people) is
replaced by slots. Sentences with exclamation marks and promotional lines, such as the requests to star the project, are left out; the
structure around them is kept. iuricode's Portuguese text is translated.

[othneil]: https://github.com/othneildrew/Best-README-Template
[iuri]: https://github.com/iuricode/readme-template
