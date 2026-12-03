# features

## variant: status-table

````markdown
<!-- block:features · capability and status -->
## Features

| Capability | What it does | Status |
| --- | --- | --- |
| {{capability_1}} | {{capability_1_sentence}} | Stable |
| {{capability_2}} | {{capability_2_sentence}} | Beta |
| {{capability_3}} | {{capability_3_sentence}} | Planned ([#{{issue_number}}][issue-1]) |

[issue-1]: {{repo_url}}/issues/{{issue_number}}
````

Status words come from tags, CHANGELOG.md or docs in the repo.

## variant: capability-table

````markdown
<!-- block:features · capabilities -->
## Features

| Capability | Where it lives |
| --- | --- |
| {{capability_1}} | `{{symbol_or_path_1}}` |
| {{capability_2}} | `{{symbol_or_path_2}}` |
| {{capability_3}} | `{{symbol_or_path_3}}` |
| {{capability_4}} | `{{symbol_or_path_4}}` |
````

Use when the repository gives no maturity level per capability.
