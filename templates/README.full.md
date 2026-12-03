<!-- README.full.md v0.2 · project track, full layout: the section set of othneildrew/Best-README-Template. Fill every double-brace slot; delete every "slot:" comment. Keep the "block:" marker of each block you use; delete a section together with its marker and its back-to-top line. -->
<!-- Full-track caps, mirrored from blocks/INDEX.md, override 1 (the normative source): 6 status badges · 12 built-with badges · 5 social or contact badges · 1 hero image · 10 non-hook blocks · 300 lines after assembly. -->
<!-- slot: search and replace these slots across the file first: {{owner}}, {{repo}}, {{repo_url}}, {{project_name}}, {{one_sentence}}, {{docs_url}}, {{linkedin_username}}, {{social_handle}}, {{contact_name}}, {{contact_email}}, {{license_name}}, {{license_file}}. -->

<!-- block:back-to-top · readme-top anchor -->
<a id="readme-top"></a>

<!-- block:badges · project shields -->
[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![License][license-shield]][license-url]
[![LinkedIn][linkedin-shield]][linkedin-url]
<!-- slot: keep or delete each badge by the evidence its class needs (blocks/INDEX.md, override 2): a status badge needs a live source in this repository, the LinkedIn badge an account the owner names. Delete a badge without that evidence, and its two definitions. -->

<!-- block:hero · centered logo and links -->
<br />
<div align="center">
  <a href="{{repo_url}}">
    <img src="{{logo_path}}" alt="Logo" width="80" height="80">
  </a>

  <h3 align="center">{{project_name}}</h3>

  <p align="center">
    {{one_sentence}}
    <br />
    <a href="{{docs_url}}"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="{{demo_url}}">View Demo</a>
    &middot;
    <a href="{{repo_url}}/issues/new?labels=bug&template=bug-report---.md">Report Bug</a>
    &middot;
    <a href="{{repo_url}}/issues/new?labels=enhancement&template=feature-request---.md">Request Feature</a>
  </p>
</div>

<!-- block:toc · collapsible -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

<!-- block:about · screenshot and reasons -->
## About The Project

[![{{screenshot_alt}}][product-screenshot]][product-url]

{{about_paragraph}}

Here's why:
* {{reason_1}}
* {{reason_2}}
* {{reason_3}}

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- block:built-with · badge list -->
### Built With

* [![{{tech_1}}][tech-1-badge]][tech-1-url]
* [![{{tech_2}}][tech-2-badge]][tech-2-url]
* [![{{tech_3}}][tech-3-badge]][tech-3-url]
<!-- slot: one line per major framework or library named in a manifest, 12 at most. Badge URLs: docs/BADGE-CATALOG.md; a larger list: https://github.com/inttter/md-badges -->

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- block:quickstart · getting started -->
## Getting Started

{{getting_started_sentence}}

### Prerequisites

* {{prerequisite_1}}
  ```sh
  {{prerequisite_1_command}}
  ```

### Installation

1. {{setup_step_1}}
2. Clone the repo and enter its directory
   ```sh
   git clone {{repo_url}}.git
   cd {{repo}}
   ```
3. {{install_step}}
   ```sh
   {{install_command}}
   ```
4. {{config_step}}
   ```{{config_language}}
   {{config_line}}
   ```
5. Change git remote url to avoid accidental pushes to base project
   ```sh
   git remote set-url origin {{your_fork_url}}
   git remote -v # confirm the changes
   ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Usage

<!-- slot: one runnable example of the most common task, taken from examples/ or tests/; screenshots and code examples may follow. -->
{{usage_paragraph}}

_For more examples, please refer to the [Documentation][docs]_

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- block:roadmap · checklist -->
## Roadmap

- [x] {{done_item_1}}
- [ ] {{open_item_1}}
- [ ] {{open_item_2}}
    - [ ] {{nested_item_1}}

See the [open issues][issues-url] for a full list of proposed features (and known issues).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- block:contributing · fork steps -->
## Contributing

If you have a suggestion that would make this better, fork the repo and create a pull request. You can also open an issue with the tag "enhancement".

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/{{feature_name}}`)
3. Commit your Changes (`git commit -m '{{commit_message}}'`)
4. Push to the Branch (`git push origin feature/{{feature_name}}`)
5. Open a Pull Request

<!-- block:credits · top contributors image -->
### Top contributors:

<a href="{{repo_url}}/graphs/contributors">
  <img src="https://contrib.rocks/image?repo={{owner}}/{{repo}}" alt="contrib.rocks image" />
</a>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## License

Distributed under the {{license_name}}. See `{{license_file}}` for more information.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- block:contact · name, handle and project link -->
## Contact

{{contact_name}} - [@{{social_handle}}][contact-social] - {{contact_email}}

Project Link: [{{repo_url}}][project-link]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- block:credits · resource list -->
## Acknowledgments

* [{{resource_1}}][res-1]
* [{{resource_2}}][res-2]
* [{{resource_3}}][res-3]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- Reference links: every Markdown link URL in this file is declared once, here. Syntax: https://www.markdownguide.org/basic-syntax/#reference-style-links -->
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
[product-screenshot]: {{screenshot_path}}
[product-url]: {{product_url}}
[tech-1-badge]: https://img.shields.io/badge/{{tech_1_label}}-{{tech_1_color}}?style=for-the-badge&logo={{tech_1_logo}}&logoColor={{tech_1_logo_color}}
[tech-1-url]: {{tech_1_url}}
[tech-2-badge]: https://img.shields.io/badge/{{tech_2_label}}-{{tech_2_color}}?style=for-the-badge&logo={{tech_2_logo}}&logoColor={{tech_2_logo_color}}
[tech-2-url]: {{tech_2_url}}
[tech-3-badge]: https://img.shields.io/badge/{{tech_3_label}}-{{tech_3_color}}?style=for-the-badge&logo={{tech_3_logo}}&logoColor={{tech_3_logo_color}}
[tech-3-url]: {{tech_3_url}}
[docs]: {{docs_url}}
[contact-social]: {{social_profile_url}}
[project-link]: {{repo_url}}
[res-1]: {{resource_1_url}}
[res-2]: {{resource_2_url}}
[res-3]: {{resource_3_url}}
