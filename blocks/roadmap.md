# roadmap

## variant: checklist

````markdown
<!-- block:roadmap · checklist -->
## Roadmap

- [x] {{done_item_1}}
- [ ] {{open_item_1}}
- [ ] {{open_item_2}}
    - [ ] {{nested_item_1}}

See the [open issues][issues-url] for a full list of proposed features (and known issues).

[issues-url]: {{repo_url}}/issues
````

Items come from issues, milestones or a roadmap file in the repository. Nested items go one level deep.
`[issues-url]` is the same definition as in `badges · project shields`; keep one.

## variant: task-checklist

````markdown
<!-- block:roadmap · task checklist -->
## Adjustments and improvements

The project is still under development and the next updates will focus on the following tasks:

- [x] {{task_1}}
- [x] {{task_2}}
- [ ] {{task_3}}
````

Tasks come from issues, milestones or a roadmap file in the repository; the source has no issue links here.
The lead sentence stays as written (blocks/INDEX.md rule 11).
