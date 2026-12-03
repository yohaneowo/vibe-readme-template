# compat

## variant: target-table

````markdown
<!-- block:compat · targets -->
## Compatibility

| Target | Versions | Source |
| --- | --- | --- |
| {{target_1}} | {{versions_1}} | [`{{source_file_1}}`][compat-source-1] |
| {{target_2}} | {{versions_2}} | [`{{source_file_2}}`][compat-source-2] |

[compat-source-1]: {{source_path_1}}
[compat-source-2]: {{source_path_2}}
````

Each source is the CI workflow or manifest that declares the value.

## variant: os-by-runtime

````markdown
<!-- block:compat · OS by runtime -->
## Compatibility

- {{os_1}}: {{runtime_1}} {{versions_1}}, from `{{source_file_1}}`
- {{os_2}}: {{runtime_2}} {{versions_2}}, from `{{source_file_2}}`

The test matrix is in [`{{ci_workflow_file}}`][compat-ci].
<!-- slot: one line per supported OS, at most 6. Each line summarises a range of runtime versions and names the CI workflow or manifest that declares it. Do not copy the CI matrix cell by cell. -->

[compat-ci]: .github/workflows/{{ci_workflow_file}}
````

The full matrix stays in the CI workflow, linked from the last line.
