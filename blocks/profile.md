# profile

## variant: intro

````markdown
<!-- block:profile · intro -->
{{intro_sentence}}
````

One sentence: what you work on and for whom.

## variant: current-focus

````markdown
<!-- block:profile · current-focus -->
- {{focus_1}}
- {{focus_2}}
````

Each bullet names work a visitor can find in a linked repository.

## variant: project-cards

````markdown
<!-- block:profile · project-cards -->
| Project | What it does | Language |
| --- | --- | --- |
| [{{project_1}}][project-1] | {{project_1_sentence}} | {{project_1_language}} |
| [{{project_2}}][project-2] | {{project_2_sentence}} | {{project_2_language}} |
````

Language comes from the repository's manifest or GitHub's language bar, not from memory.

## variant: contact-pills

````markdown
<!-- block:profile · contact-pills -->
[<kbd>{{contact_1_label}}</kbd>][contact-1] [<kbd>{{contact_2_label}}</kbd>][contact-2]
````

Plain links styled with `<kbd>`; no badge service is needed.
