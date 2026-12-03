# Coverage of the othneildrew and iuricode templates

One row per pattern in [othneildrew/Best-README-Template][othneil] at commit `fc444eb7b04b2e4863f6080b1507a219e95103fa`
(files `README.md`, `BLANK_README.md`) and [iuricode/readme-template][iuri] at commit `6b590c0aec422ef119d2448a223249d6c4461cf9`
(files `README.md`, `perfil/`, `repositorio/`, `badges-shields/`, `cards-status/`, `avancado/`), read on 2026-12-03.
"In the kit" names the block and variant (`block · variant`), the template or the file that gives the same result in the same way.
Full-track blocks and variants are used with `templates/README.full.md`, `templates/README.full-tasks.md` or `templates/PROFILE.full.md`.

## othneildrew/Best-README-Template

| # | Source file | Pattern | In the kit |
| --- | --- | --- | --- |
| 1 | README.md, BLANK_README.md | `<a id="readme-top"></a>` anchor at the top of the file | `back-to-top · readme-top-anchor` (the source's `id` form); `templates/README.full.md`. `back-to-top · readme-top-name` adds the `<a name="readme-top"></a>` form GitHub Docs document |
| 2 | README.md, BLANK_README.md | `<p align="right">(<a href="#readme-top">back to top</a>)</p>` at the end of each section, and a second one in About The Project at the end of Built With | `back-to-top` (both variants); `templates/README.full.md` keeps both links of About The Project (override 8 of `blocks/INDEX.md`) |
| 3 | README.md, BLANK_README.md | Instruction comments and section-label comments such as `<!-- PROJECT SHIELDS -->`; a comment on reference-style links with a Markdown Guide link | `<!-- slot: -->` comments and `<!-- block:<id> -->` markers in every template; the reference-list comment of `templates/README.full.md` links the Markdown Guide page |
| 4 | README.md, BLANK_README.md | Six for-the-badge shields: contributors, forks, stars, issues, license, LinkedIn, reference-style | `badges · project-shields`; `templates/README.full.md`; `docs/BADGE-CATALOG.md`, "Repository badges" |
| 5 | README.md, BLANK_README.md | Centered logo linked to the repository, 80 by 80 | `hero · centered-logo-links` |
| 6 | README.md, BLANK_README.md | Centered `<h3>` title and `<p>` description | `hero · centered-logo-links` |
| 7 | README.md, BLANK_README.md | Bold "Explore the docs »" link | `hero · centered-logo-links` |
| 8 | README.md, BLANK_README.md | View Demo · Report Bug · Request Feature links with issue labels and templates | `hero · centered-logo-links` |
| 9 | README.md, BLANK_README.md | Collapsible table of contents: `<details>` with nested `<ol>` and `<ul>`; no entry for Top contributors | `toc · collapsible`; `templates/README.full.md`. Override 8 of `blocks/INDEX.md` leaves out `### Top contributors:` as the source does |
| 10 | README.md, BLANK_README.md | "About The Project" with a linked screenshot | `about · screenshot-and-reasons` |
| 11 | README.md | "Here's why:" list of reasons | `about · screenshot-and-reasons` |
| 12 | BLANK_README.md | About paragraph listing the placeholder names to search and replace (`github_username`, `repo_name`, `project_title`, ...) | Line 3 of `templates/README.full.md`: a `slot:` comment listing the slots to search and replace (`{{owner}}`, `{{repo}}`, `{{project_name}}`, ...) |
| 13 | README.md, BLANK_README.md | "Built With": a list of eight linked for-the-badge technology badges | `built-with · badge-list`; `docs/BADGE-CATALOG.md`, "Built With" |
| 14 | README.md, BLANK_README.md | "Getting Started" introduction | `quickstart · getting-started` |
| 15 | README.md, BLANK_README.md | "Prerequisites" list with an install command under each item | `quickstart · getting-started` |
| 16 | README.md, BLANK_README.md | "Installation": five numbered steps with code: get an API key, clone, install, enter the key in `config.js` (a `js` block), `git remote set-url` | `quickstart · getting-started`; `templates/README.full.md`: the same five steps, with setup and configuration optional and the configuration line in a block of its own language. The clone step adds `cd` into the new directory, which the source leaves out |
| 17 | README.md, BLANK_README.md | "Usage" paragraph and "For more examples, please refer to the Documentation" | Usage section of `templates/README.full.md`; Usage section of `templates/README.core.md` |
| 18 | README.md, BLANK_README.md | "Roadmap" checklist with nested items and a link to the open issues | `roadmap · checklist` |
| 19 | README.md, BLANK_README.md | "Contributing" paragraph and five numbered fork, branch, commit, push, pull-request steps | `contributing · fork-steps` |
| 20 | README.md, BLANK_README.md | "Top contributors" image from contrib.rocks, linked to the contributors graph | `credits · top-contributors-image` |
| 21 | README.md, BLANK_README.md | "License": "Distributed under ... See `LICENSE.txt` for more information." | License section of `templates/README.full.md`, with the file name as the `{{license_file}}` slot |
| 22 | README.md, BLANK_README.md | "Contact": name, social handle, email, project link | `contact · name-handle-link` |
| 23 | README.md, BLANK_README.md | "Acknowledgments": a list of linked resources | `credits · resource-list` |
| 24 | README.md, BLANK_README.md | Reference-style link and image definitions at the bottom of the file | Rule 6 of `blocks/INDEX.md`; the reference list of every template |
| 25 | BLANK_README.md | Comment pointing to a larger list of ready-made badges at inttter/md-badges | The built-with `slot:` comment of `templates/README.full.md` and "How to use" in `docs/BADGE-CATALOG.md` link inttter/md-badges; `docs/BADGE-CATALOG.md` holds the badges of both sources |
| 92 | README.md | A filled example README that sends the reader to the blank template: "Use the `BLANK_README.md` to get started" | The root `README.md`, composed from `templates/README.core.md`: its Quickstart copies the blank template to `README.draft.md`, or `templates/README.full.md` or `README.full-tasks.md` for the full layout |

## iuricode/readme-template

| # | Source file | Pattern | In the kit |
| --- | --- | --- | --- |
| 26 | README.md | Centered header: title with an emoji, a bold tagline and, after `<br/>`, a second line | `hero · centered-title-nav`; the emoji is the `{{title_emoji}}` slot (override 9 of `blocks/INDEX.md`) |
| 27 | README.md | Coloured for-the-badge row: license, stars, forks, PRs welcome, inside the centered header | `badges · community`, placed at the badges slot of `hero · centered-title-nav`; `docs/BADGE-CATALOG.md`, "Repository badges" |
| 28 | README.md | Row of six navigation links separated by " · ", after the badges | `hero · centered-title-nav`: up to 6 nav links after the badges (override 10 of `blocks/INDEX.md`) |
| 29 | README.md | `---` rule between parts of the page | GFM Markdown (rule 7 of `blocks/INDEX.md`); `hero · centered-title-nav` ends with it; used in `profile · greeting-emoji`, `profile · skill-icons` and the profile templates |
| 30 | README.md | "What you find here" table: folder, purpose, result | `contents · folder-table` |
| 31 | README.md | "How to use" numbered steps: choose a template, copy it, replace the placeholders | `contents · how-to-use` |
| 32 | README.md | TIP alert | `callouts · tip`; `docs/FORMATTING.md` shows all five alert types with their code |
| 33 | README.md | Tables listing the templates with a link and a style each | `contents · link-table` |
| 34 | README.md | Folder tree with a comment per entry in a `text` code block | `architecture · annotated-tree` (full track; evidence and caps in override 10 of `blocks/INDEX.md`) |
| 35 | README.md | Contributing paragraph: contributions welcome, from a new template to a missing badge or a broken link, and a link to CONTRIBUTING.md on how to submit a pull request | `contributing · contributions-welcome` |
| 36 | README.md | License line linking the licence file (`LICENSE.md` in the source) | License section of `templates/README.full-tasks.md`, linking the `{{license_file}}` slot |
| 37 | README.md | Credits: a lead sentence, a list of linked projects and a note on the licence of adapted content | `credits · credits-licence-note` |
| 38 | repositorio/exemplo-01.md | Plain `# Project name` title and a comment saying what to replace | `hero · title-only`; header comments of `templates/README.full-tasks.md` |
| 39 | repositorio/exemplo-01.md | Five unlinked for-the-badge badges: repo size, language count, forks, open issues, open pull requests | `badges · repo-stats`; `docs/BADGE-CATALOG.md`, "Repository badges" |
| 40 | repositorio/exemplo-01.md | Project image as `<img src alt>` | `demo · html-image` |
| 41 | repositorio/exemplo-01.md | Blockquote introduction of two or three lines | `about · blockquote-intro` |
| 42 | repositorio/exemplo-01.md | "Adjustments and improvements" task checklist with a lead sentence, no issue links | `roadmap · task-checklist`; `templates/README.full-tasks.md`. Override 9 of `blocks/INDEX.md` lets the lead sentence and the unlinked tasks stay |
| 43 | repositorio/exemplo-01.md | "Prerequisites" list: runtime, operating system, documentation read | `quickstart · per-os-install` |
| 44 | repositorio/exemplo-01.md | "Installing" with separate Linux and macOS (`bash`) and Windows (`powershell`) code blocks | `quickstart · per-os-install` |
| 45 | repositorio/exemplo-01.md | "Using" with a usage code block and a line asking for run commands, examples and an options reference | `quickstart · per-os-install`; `templates/README.full-tasks.md` (the line is the `{{usage_notes}}` slot) |
| 46 | repositorio/exemplo-01.md | Five numbered contributing steps and a link to GitHub's guide on creating a pull request | `contributing · fork-steps-docs-link` |
| 47 | repositorio/exemplo-01.md | Contributors as an HTML table of avatars from `github.com/<login>.png` with names in `<sub><b>` | `credits · avatar-table` |
| 48 | repositorio/exemplo-01.md | "Be one of the contributors" with a link to CONTRIBUTING.md | `contributing · invitation`, which defines its own `[contributing]` link |
| 49 | repositorio/exemplo-01.md | License line naming the licence and linking the file (`LICENSE.md` in the source) | License section of `templates/README.full-tasks.md`, linking the `{{license_file}}` slot |
| 50 | repositorio/exemplo-01.md | Emoji at the start of section headings | `templates/README.full-tasks.md`, `quickstart · per-os-install` and the profile variants; kept only when the user asks (override 9 of `blocks/INDEX.md`) |
| 51 | perfil/exemplo-01.md | Illustration floated right, `<img align="right" width="400">` | `profile · illustration-intro`. The illustration is a file committed to the profile repository; the source hotlinks a file from another account's repository, which no allow-list host covers |
| 52 | perfil/exemplo-01.md | `<p align="left">` paragraphs: introduction, languages, tools, contact prompt, with emoji | `profile · illustration-intro` |
| 53 | perfil/exemplo-01.md | Linked flat-square contact badges in HTML: Gmail, LinkedIn, WhatsApp, Facebook, Instagram | `profile · contact-badges-html` (all five); `templates/profile-styles/style-01.md`; `docs/BADGE-CATALOG.md`, "Profile contact badges" |
| 54 | perfil/exemplo-02.md | Introduction written as JavaScript classes in a `js` code block | `profile · code-intro` |
| 55 | perfil/exemplo-03.md | Stats card floated right, with custom title, text, icon and background colours | `profile · stats-beside-intro`. Host changed from the source's public github-readme-stats instance, which was paused (HTTP 503, DEPLOYMENT_PAUSED) on 2026-12-03, to `github-stats-extended.vercel.app`; parameters unchanged |
| 56 | perfil/exemplo-03.md | `### Hello, my name is` heading, static "Overview" badge, `<p>` line on work and stack | `profile · stats-beside-intro`; `docs/BADGE-CATALOG.md`, "Repository badges" (static label and message) |
| 57 | perfil/exemplo-04.md | Work experience, three jobs: organisation logo from `github.com/<org>.png` floated left, role, company and type, technologies, featured projects; a LinkedIn closing line | `profile · work-experience`; `templates/profile-styles/style-04.md` with three entries; `templates/PROFILE.full.md` shows one |
| 58 | perfil/exemplo-05.md | Greeting heading with emoji, introduction, 🔭 project line, 💬 contact line, `---` | `profile · greeting-emoji` |
| 59 | perfil/exemplo-05.md | Twelve skill icons: `<code><img height="32">` from github/explore at a pinned commit, then a `---` rule | `profile · skill-icons` (ends with the rule); `templates/profile-styles/style-05.md` with 12 icons (`templates/PROFILE.full.md` shows two); `docs/BADGE-CATALOG.md`, "Skill icon topics". Fixed images, not counted as live widgets (overrides 3 and 12 of `blocks/INDEX.md`) |
| 60 | perfil/exemplo-05.md | "GitHub Stats" section with an unlinked stats card | `templates/profile-styles/style-05.md` and `templates/PROFILE.full.md`: `![GitHub Stats][stats-card]` under `stats-cards · stats-card`. Host changed from the paused github-readme-stats public instance to `github-stats-extended.vercel.app` |
| 61 | perfil/exemplo-06.md | Visitor counter image at the top (komarev.com) | `stats-cards · visitor-counter` |
| 62 | perfil/exemplo-06.md | "About me" bullets that start with emoji | `profile · about-bullets` |
| 63 | perfil/exemplo-06.md | Skills as 22 flat dark-grey badges in four bold-labelled groups | `profile · skill-badges-grouped`; `templates/profile-styles/style-06.md` with the four groups and 22 badges (`templates/PROFILE.full.md` shows two groups with three); `docs/BADGE-CATALOG.md`, "Profile skill badges" |
| 64 | perfil/exemplo-06.md | Stats card with the dracula theme in `<a><img height="180"></a>` | `stats-cards · stats-card-html`; `templates/profile-styles/style-06.md` with `theme=dracula`. Host changed from the paused github-readme-stats public instance to `github-stats-extended.vercel.app` |
| 65 | perfil/exemplo-06.md | "Where to find me": LinkedIn and email badges and a social-style followers badge | `profile · contact-badges`; `docs/BADGE-CATALOG.md`, "Profile contact badges" |
| 66 | perfil/exemplo-07.md | Table of three cards side by side: stats, top languages, streak | `stats-cards · dashboard-table`. Stats and top-language cards moved from the paused github-readme-stats public instance to `github-stats-extended.vercel.app`; the streak card keeps `streak-stats.demolab.com` |
| 67 | perfil/exemplo-07.md | Centered `<h3>` "Profile visitors" heading and a centered visitor counter | `stats-cards · visitor-counter-centered` |
| 68 | perfil/ | Seven profile styles, one file each | `templates/profile-styles/style-01.md` to `style-07.md`, one file per style assembled as in the source; `templates/PROFILE.full.md` holds all seven sections to pick from |
| 69 | badges-shields/readme.md | How to use: take the URL, write `<img src>` or `![image]()`, paste it into the README | `docs/BADGE-CATALOG.md`, "How to use": the same three steps and both forms, then the kit's reference-style form for a composed README |
| 70 | badges-shields/readme.md | Note on logos removed from Simple Icons | `docs/BADGE-CATALOG.md`, note under "How to use" |
| 71 | badges-shields/readme.md | Menu of in-page links, starting with "How to use" | `toc · link-list`; `docs/BADGE-CATALOG.md`, "Contents", starting with "How to use" |
| 72 | badges-shields/readme.md | Contact badges, 6 | `docs/BADGE-CATALOG.md`, "Contact" |
| 73 | badges-shields/readme.md | Social badges, 13 | `docs/BADGE-CATALOG.md`, "Social" |
| 74 | badges-shields/readme.md | Blog badges, 6 | `docs/BADGE-CATALOG.md`, "Blog" |
| 75 | badges-shields/readme.md | Streaming badges, 6 | `docs/BADGE-CATALOG.md`, "Streaming" |
| 76 | badges-shields/readme.md | IDE badges, 3 | `docs/BADGE-CATALOG.md`, "IDEs" |
| 77 | badges-shields/readme.md | Skill badges, 97 | `docs/BADGE-CATALOG.md`, "Skills" |
| 78 | badges-shields/readme.md | Game badges, 7 | `docs/BADGE-CATALOG.md`, "Games" |
| 79 | badges-shields/readme.md | Badge styles: flat, flat-square, plastic, for-the-badge, social | `docs/BADGE-CATALOG.md`, "Badge styles" |
| 80 | badges-shields/readme.md | Link to the Shields project on GitHub (badges/shields) | `docs/BADGE-CATALOG.md`, "How to use": badges/shields on GitHub, and shields.io |
| 81 | cards-status/readme.md | Linked stats card: copy, then replace the user name | `stats-cards · stats-card`; `docs/BADGE-CATALOG.md`, "Stats cards". Host changed from the paused github-readme-stats public instance to `github-stats-extended.vercel.app` |
| 82 | cards-status/readme.md | Icons on the stats card with `show_icons=true` | `stats-cards · stats-card` (set in the snippet); `docs/BADGE-CATALOG.md`, "Stats cards" |
| 83 | cards-status/readme.md | Top-languages card, compact layout, `hide=html` | `stats-cards · top-languages`; `docs/BADGE-CATALOG.md`, "Stats cards". Host changed as in row 81 |
| 84 | cards-status/readme.md | Top-languages card without hidden languages | `stats-cards · top-languages` (the snippet hides none; the note shows `hide=`); `docs/BADGE-CATALOG.md`, "Stats cards" |
| 85 | cards-status/readme.md | Eleven themes, each shown on both cards | `docs/BADGE-CATALOG.md`, "Stats card themes": each theme with the stats card and the top-languages card rendered. `theme=` slot in `stats-cards · stats-card`, `· top-languages`, `· stats-card-html` and `· dashboard-table`; the two visitor counters take a colour, not a theme. Host changed as in row 81; GitHub-Stats-Extended lists the same theme names |
| 86 | cards-status/readme.md | Link from each card to the stats project | `stats-cards · stats-card` and `· top-languages` link to GitHub-Stats-Extended, the project that now serves the card |
| 87 | avancado/readme.md | Alerts of all five types: NOTE, TIP, IMPORTANT, WARNING, CAUTION | `callouts · preview-note` (NOTE), `· tip`, `· important`, `· breaking-change` (WARNING), `· security-note` (CAUTION); `docs/FORMATTING.md`, "Alerts" |
| 88 | avancado/readme.md | Collapsed section with a heading and code inside, blank lines around the content | `callouts · collapsed-section`; `callouts · faq`; `docs/FORMATTING.md`, "Collapsed section" |
| 89 | avancado/readme.md | Mermaid flowchart in a fenced `mermaid` block | `architecture · mermaid`; `docs/FORMATTING.md`, "Mermaid diagram" |
| 90 | avancado/readme.md | GeoJSON map in a fenced `geojson` block | `map · geojson`; `docs/FORMATTING.md`, "Map" |
| 91 | avancado/readme.md | A sentence naming TopoJSON as the second map format; the source has no TopoJSON example | The sentence: `docs/FORMATTING.md`, "Map". Added by the kit, not in the source: the `map · topojson` snippet |
| 93 | README.md | TIP: a profile README goes in a public repository named after the user name, and GitHub shows it on the profile | Header comments of `templates/PROFILE.core.md`, `templates/PROFILE.full.md` and each `templates/profile-styles/` file; the profile line of the root `README.md`; `docs/RENDERING.md` cites GitHub Docs for it |
| 94 | README.md | "Repository templates": a link to the single project template and the list of what it contains | `contents · link-guide` |
| 95 | cards-status/readme.md | Teaching layout: the code of each card in a `md` block, the rendered card right after it | `docs/BADGE-CATALOG.md`, "Stats cards" |
| 96 | avancado/readme.md | Teaching layout: each construct rendered, then its code ("The code above is written like this"), with a usage line for alerts and a note on blank lines in `<details>` | `docs/FORMATTING.md`; the blank-line note also under `callouts · collapsed-section` |

## Section sets

| Source layout | Template |
| --- | --- |
| othneildrew `README.md` and `BLANK_README.md`: anchor, shields, logo header, table of contents, About, Built With, Getting Started, Usage, Roadmap, Contributing with top contributors, License, Contact, Acknowledgments, back-to-top links | `templates/README.full.md` |
| iuricode `repositorio/exemplo-01.md`: title, statistics badges, image, intro, task list, Prerequisites, Installing, Using, Contributing, Collaborators, Be one of the contributors, License | `templates/README.full-tasks.md` |
| iuricode `README.md`: centered header with tagline, badges and nav row, What you find here, How to use, TIP, template tables, single-template guide, structure tree, Contributing, License, Credits | No template file: the collection layout, override 5 of `blocks/INDEX.md`, gives the order: `hero · centered-title-nav` with `badges · community`, `contents · folder-table`, `contents · how-to-use` as the quickstart hook, `callouts · tip`, `contents · link-table` and `· link-guide`, `architecture · annotated-tree`, `contributing · contributions-welcome`, the License section of `templates/README.full-tasks.md`, `credits · credits-licence-note` |
| iuricode `perfil/exemplo-01.md` to `exemplo-07.md` | `templates/profile-styles/style-01.md` to `style-07.md`, one per style; `templates/PROFILE.full.md` to pick from |

## Wording

Section text is written in the kit's wording rules. Example content in the sources (sample companies, sample badges, sample people) is
replaced by slots; settings such as colours and card themes stay as in the source. Sentences with exclamation marks and promotional
lines, such as the requests to star the project, are left out; the structure around them is kept. iuricode's Portuguese text is
translated. Where the source and a kit rule differ, the full track keeps the source's form under one of the Legacy Compatibility Overrides
in `blocks/INDEX.md`. "Added by the kit" marks content the source does not have.

## Known differences from the sources

Each pattern above is present with the same kind of component, the same information and the same data service. These details differ:

- othneildrew's `BLANK_README.md` shows the names to search and replace (`github_username`, `repo_name`, ...) in the About text; the kit lists its slots in a `slot:` comment on line 3 of `templates/README.full.md`.
- In othneildrew's `BLANK_README.md` the back-to-top link of Contributing sits before "Top contributors"; `templates/README.full.md` puts it after the contributor image, at the end of the section, as othneildrew's `README.md` does.
- The License line of `templates/README.full.md` names the licence file without a link, as othneildrew's does; `templates/README.full-tasks.md` and the core template link it.
- The stats and top-language cards link to GitHub-Stats-Extended, the project whose instance now serves the images, not to anuraghazra/github-readme-stats.
- No filled example exists for the full track; the composed examples in `examples/` are lean.
- In the collection layout the License section comes from `templates/README.full-tasks.md`: its sentence follows `repositorio/exemplo-01.md` ("This project is under the ... license. See the LICENSE file ..."), not the wording of iuricode's `README.md` ("Distributed under the MIT license. See `LICENSE.md` ..."), and its link text is "LICENSE" whatever the file is called.
- The collection layout has no template file; its order is written out in override 5 of `blocks/INDEX.md`.

[othneil]: https://github.com/othneildrew/Best-README-Template
[iuri]: https://github.com/iuricode/readme-template
