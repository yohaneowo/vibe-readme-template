# contributing

## variant: fork-steps

````markdown
<!-- block:contributing · fork steps -->
## Contributing

If you have a suggestion that would make this better, fork the repo and create a pull request. You can also open an issue with the tag "enhancement".

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/{{feature_name}}`)
3. Commit your Changes (`git commit -m '{{commit_message}}'`)
4. Push to the Branch (`git push origin feature/{{feature_name}}`)
5. Open a Pull Request
````

Goes where the full templates put Contributing (blocks/INDEX.md, override 4); not for a lean README. Keep the label name only if the repository has an "enhancement" label.

## variant: fork-steps-docs-link

````markdown
<!-- block:contributing · fork steps with docs link -->
## Contributing to {{project_name}}

To contribute to {{project_name}}, follow these steps:

1. Fork this repository.
2. Create a branch: `git checkout -b <branch_name>`.
3. Make your changes and commit them: `git commit -m '<commit_message>'`
4. Push to the original branch: `git push origin <branch_name>`
5. Create the pull request.

Alternatively, see the GitHub documentation on [creating a pull request][gh-create-pr].

[gh-create-pr]: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request
````

The angle-bracket names stay as written: the reader replaces them.

## variant: invitation

````markdown
<!-- block:contributing · invitation -->
## Be one of the contributors

Want to be part of this project? Read [CONTRIBUTING.md][contributing] to see how to contribute.

[contributing]: CONTRIBUTING.md
````

Only when CONTRIBUTING.md exists. If the reference list already defines `[contributing]` with this path, keep one definition.

## variant: contributions-welcome

````markdown
<!-- block:contributing · contributions welcome -->
## Contributing

Contributions are welcome, whether a new {{new_item}}, a missing {{missing_item}} or a broken link. Read the [contribution guide][contributing] to see how to submit your pull request.

[contributing]: CONTRIBUTING.md
````

Full track. The Contributing section of iuricode's `README.md`: what a contribution can be, then where to read how to submit it.
Name the kinds of contribution CONTRIBUTING.md lists. Only when CONTRIBUTING.md exists; keep one `[contributing]` definition.
