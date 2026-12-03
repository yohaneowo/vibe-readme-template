# contents

## variant: folder-table

````markdown
<!-- block:contents · folder table -->
## What you find here

| Folder | For | Result |
| --- | --- | --- |
| [`{{folder_1}}/`][folder-1] | {{folder_1_for}} | {{folder_1_result}} |
| [`{{folder_2}}/`][folder-2] | {{folder_2_for}} | {{folder_2_result}} |
| [`{{folder_3}}/`][folder-3] | {{folder_3_for}} | {{folder_3_result}} |

[folder-1]: {{folder_1}}
[folder-2]: {{folder_2}}
[folder-3]: {{folder_3}}
````

One row per folder a reader picks from, as in iuricode's `README.md`: what the folder is for and what the reader gets.

## variant: how-to-use

````markdown
<!-- block:contents · how to use -->
## How to use

1. Choose a {{item_kind}} and open its `.md` file.
2. Copy the content and paste it into your `README.md`.
3. Replace {{placeholder_list}} with your own data.
````

`placeholder_list` names the placeholders the files really use, each in backticks. The source follows with a TIP alert (`callouts · tip`).

## variant: link-table

````markdown
<!-- block:contents · link table -->
## {{collection_heading}}

| Template | Style |
| --- | --- |
| [{{item_1}}][item-1] | {{item_1_style}} |
| [{{item_2}}][item-2] | {{item_2_style}} |
| [{{item_3}}][item-3] | {{item_3_style}} |

[item-1]: {{item_1_path}}
[item-2]: {{item_2_path}}
[item-3]: {{item_3_path}}
````

One row per file, linked, with the style it shows in a few words. The source has one table per collection.

## variant: link-guide

````markdown
<!-- block:contents · link with guide -->
## {{collection_heading}}

[{{item_name}}][item-guide] is {{item_summary}}: {{section_list}}.

[item-guide]: {{item_path}}
````

For a collection of one file: the link and the list of what that file contains, in its order.
