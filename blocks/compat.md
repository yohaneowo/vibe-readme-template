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

| OS | {{runtime_1}} | {{runtime_2}} |
| --- | --- | --- |
| {{os_1}} | {{cell_1_1}} | {{cell_1_2}} |
| {{os_2}} | {{cell_2_1}} | {{cell_2_2}} |
<!-- slot: cells read "configured in CI" or "not in CI", copied from the CI matrix. -->
````
