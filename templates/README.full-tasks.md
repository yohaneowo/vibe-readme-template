<!-- README.full-tasks.md v0.2 · project track, full layout: the section set of iuricode/readme-template, repositorio/exemplo-01.md. Fill every double-brace slot; delete every "slot:" comment. Keep the "block:" marker of each block you use; delete a section together with its marker. -->
<!-- Full-track caps, mirrored from blocks/INDEX.md, override 1 (the normative source): 6 status badges · 12 built-with badges · 5 social or contact badges · 1 hero image · 10 non-hook blocks · 300 lines after assembly. -->
<!-- slot: heading emoji: blocks/INDEX.md, override 9; when it does not apply, delete each emoji and the space after it. -->
<!-- slot: replace {{owner}}/{{repo}} with your user name and repository name; lead sentences: blocks/INDEX.md, override 9. -->

<!-- block:hero · title only -->
# {{project_name}}

<!-- block:badges · repository statistics -->
![GitHub repo size][repo-size-badge]
![GitHub language count][lang-count-badge]
![GitHub forks][repo-forks-badge]
![GitHub open issues][open-issues-badge]
![GitHub open pull requests][open-prs-badge]

<!-- block:demo · HTML image -->
<img src="{{image_path}}" alt="{{alt_text}}">

<!-- block:about · blockquote intro -->
> {{intro_lines}}
<!-- slot: intro_lines = 2 or 3 lines on what the project does, taken from its docs or manifest description. -->

<!-- block:roadmap · task checklist -->
## Adjustments and improvements

The project is still under development and the next updates will focus on the following tasks:

- [x] {{task_1}}
- [x] {{task_2}}
- [ ] {{task_3}}

<!-- block:quickstart · prerequisites and per-OS install -->
## 💻 Prerequisites

Before you start, check that you meet the following requirements:

- You have installed {{runtime_and_version}}.
- You have a {{supported_os}} machine.
- You have read [{{guide_name}}][guide].

## 🚀 Installing {{project_name}}

To install {{project_name}}, follow these steps:

Linux and macOS:

```bash
{{install_command_unix}}
```

Windows:

```powershell
{{install_command_windows}}
```

## ☕ Using {{project_name}}

To use {{project_name}}, follow these steps:

```bash
{{usage_example}}
```

{{usage_notes}}
<!-- slot: usage_notes = run commands, examples and an options reference users will find useful, from the repo's docs. -->

<!-- block:contributing · fork steps with docs link -->
## 📫 Contributing to {{project_name}}

To contribute to {{project_name}}, follow these steps:

1. Fork this repository.
2. Create a branch: `git checkout -b <branch_name>`.
3. Make your changes and commit them: `git commit -m '<commit_message>'`
4. Push to the original branch: `git push origin <branch_name>`
5. Create the pull request.

Alternatively, see the GitHub documentation on [creating a pull request][gh-create-pr].

<!-- block:credits · avatar table -->
## 🤝 Collaborators

We thank the following people who contributed to this project:

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/{{login_1}}" title="{{name_1}} on GitHub">
        <img src="https://github.com/{{login_1}}.png" width="100" alt="Photo of {{name_1}} on GitHub"/><br>
        <sub>
          <b>{{name_1}}</b>
        </sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/{{login_2}}" title="{{name_2}} on GitHub">
        <img src="https://github.com/{{login_2}}.png" width="100" alt="Photo of {{name_2}} on GitHub"/><br>
        <sub>
          <b>{{name_2}}</b>
        </sub>
      </a>
    </td>
  </tr>
</table>

<!-- block:contributing · invitation -->
## 😄 Be one of the contributors

Want to be part of this project? Read [CONTRIBUTING.md][contributing] to see how to contribute.

## 📝 License

This project is under the {{license_name}} license. See the [LICENSE][license-url] file for more details.

<!-- Reference links: every Markdown link URL in this file is declared once, here. -->
[repo-size-badge]: https://img.shields.io/github/repo-size/{{owner}}/{{repo}}?style=for-the-badge
[lang-count-badge]: https://img.shields.io/github/languages/count/{{owner}}/{{repo}}?style=for-the-badge
[repo-forks-badge]: https://img.shields.io/github/forks/{{owner}}/{{repo}}?style=for-the-badge
[open-issues-badge]: https://img.shields.io/github/issues/{{owner}}/{{repo}}?style=for-the-badge
[open-prs-badge]: https://img.shields.io/github/issues-pr/{{owner}}/{{repo}}?style=for-the-badge
[guide]: {{guide_url}}
[gh-create-pr]: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request
[contributing]: CONTRIBUTING.md
[license-url]: {{license_file}}
