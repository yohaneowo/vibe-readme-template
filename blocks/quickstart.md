# quickstart

## variant: single-command

````markdown
<!-- block:quickstart · single command -->
Requires {{runtime_and_version}}.

```sh
{{run_command}}
```

Paste this into Claude Code, Codex, Cursor or another coding agent:

```text
Clone {{repo_url}}. If the repo has an AGENTS.md, read it first.
Then run `{{run_command}}` and show me the output.
```
````

Replaces everything from the core quickstart marker to the next heading.

## variant: package-managers

````markdown
<!-- block:quickstart · per package manager -->
Requires {{runtime_and_version}}.

```sh
{{install_command}}
```

<details>
<summary>{{alt_manager_1}}</summary>

```sh
{{alt_install_command_1}}
```

</details>
<!-- slot: one <details> per extra package manager the repo documents. -->

Paste this into Claude Code, Codex, Cursor or another coding agent:

```text
Clone {{repo_url}} and set it up. If the repo has an AGENTS.md, read it first.
Then run the Quickstart in README.md and show me the output of `{{verify_command}}`.
```
````

Replaces everything from the core quickstart marker to the next heading.

## variant: docker

````markdown
<!-- block:quickstart · Docker -->
Requires Docker.

```sh
docker run --rm {{image_name}}:{{image_tag}} {{run_args}}
```
<!-- slot: image_name and image_tag come from the Dockerfile, compose file or registry workflow in the repo. -->

Paste this into Claude Code, Codex, Cursor or another coding agent:

```text
If the repo has an AGENTS.md, read it first.
Then run `docker run --rm {{image_name}}:{{image_tag}} {{run_args}}` and show me the output.
```
````

Replaces everything from the core quickstart marker to the next heading.

## variant: mcp-config

````markdown
<!-- block:quickstart · MCP server -->
Add this to the MCP configuration of your client:

```json
{
  "mcpServers": {
    "{{server_name}}": {
      "command": "{{command}}",
      "args": [{{args}}]
    }
  }
}
```

Then ask your agent: "If the repo has an AGENTS.md, read it first. Then list the tools the {{server_name}} server provides."
<!-- slot: command and args are copied from the repo's own MCP setup docs or manifest. -->
````

Replaces everything from the core quickstart marker to the next heading.
