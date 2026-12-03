# callouts

## variant: preview-note

````markdown
<!-- block:callouts · preview -->
> [!NOTE]
> {{project_name}} is a preview ({{version}}). {{what_may_change}}
<!-- slot: version comes from a tag, manifest or CHANGELOG.md. -->
````

## variant: breaking-change

````markdown
<!-- block:callouts · breaking change -->
> [!WARNING]
> {{version}} changes {{what_changed}}. Migration steps are in [CHANGELOG.md][changelog].
````

## variant: security-note

````markdown
<!-- block:callouts · security -->
> [!CAUTION]
> {{risk_sentence}} See [SECURITY.md][security].
````

## variant: faq

````markdown
<!-- block:callouts · FAQ -->
<details>
<summary>{{question_1}}</summary>

{{answer_1}}

</details>
````

Alerts sit at the top level of the document, never inside `<details>`, a list or a table.
