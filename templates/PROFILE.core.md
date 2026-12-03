<!-- PROFILE.core.md v0.2 · profile track. agent/COMPOSE.md covers the project track only; compose a profile with the profile rules in blocks/INDEX.md. -->
<!-- Fill every double-brace slot; delete every "slot:" comment. Keep the "block:" marker of each section you keep; delete it with any section you delete. -->
<!-- Caps: blocks/INDEX.md, rows "badges" and "profile", and global rule 8. Project blocks do not go into a profile. -->
<!-- Check the profile caps by reading: scripts/check.mjs checks project-track READMEs only, so its badge and line caps do not apply here. -->
<!-- GitHub shows this file on your profile page when it is README.md in the root of a public repository named after your user name. -->

# {{display_name}}

<!-- block:profile · intro -->
{{intro_sentence}}
<!-- slot: intro_sentence = what you work on and for whom. No adjective you cannot measure. -->

## Current focus

<!-- block:profile · current-focus -->
<!-- slot: 1 to 3 bullets. Each names work a visitor can find in a linked repository. -->
- {{focus_1}}
- {{focus_2}}

## Projects

<!-- block:profile · project-cards -->
<!-- slot: every row links to a repository that exists. Delete rows you cannot back. -->
| Project | What it does | Language |
| --- | --- | --- |
| [{{project_1}}][project-1] | {{project_1_sentence}} | {{project_1_language}} |
| [{{project_2}}][project-2] | {{project_2_sentence}} | {{project_2_language}} |

## Contact

<!-- block:profile · contact-pills -->
[<kbd>{{contact_1_label}}</kbd>][contact-1] [<kbd>{{contact_2_label}}</kbd>][contact-2]

<!-- Reference links: every URL in this file is declared once, here. -->
[project-1]: {{project_1_url}}
[project-2]: {{project_2_url}}
[contact-1]: {{contact_1_url}}
[contact-2]: {{contact_2_url}}
