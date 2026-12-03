# architecture

## variant: mermaid

````markdown
<!-- block:architecture · diagram -->
## Architecture

**Stack:** {{stack_item_1}} · {{stack_item_2}} · {{stack_item_3}}

```mermaid
flowchart LR
  {{node_a}} --> {{node_b}}
  {{node_b}} --> {{node_c}}
```
<!-- slot: each node is a component or package named in a manifest. -->
````

## variant: directory-map

````markdown
<!-- block:architecture · directory map -->
## Architecture

**Stack:** {{stack_item_1}} · {{stack_item_2}} · {{stack_item_3}}

```text
{{dir_1}}/    {{dir_1_role}}
{{dir_2}}/    {{dir_2_role}}
{{dir_3}}/    {{dir_3_role}}
```
````

List directories that exist; give each one role in a few words.

## variant: annotated-tree

````markdown
<!-- block:architecture · annotated tree -->
## Structure

```text
{{repo}}/
├── {{dir_1}}/    # {{dir_1_comment}}
├── {{dir_2}}/    # {{dir_2_comment}}
├── {{file_1}}    # {{file_1_comment}}
└── {{file_2}}    # {{file_2_comment}}
```
````

Full track. A folder tree with a comment per entry, as in iuricode's `README.md`; no stack line.
Every entry exists in the repository. Its "include when" is the full-track one in blocks/INDEX.md.
