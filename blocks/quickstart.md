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
Clone {{repo_url}}, run `{{run_command}}` and show me the output.
```
````

Replaces the Quickstart section body of the core template.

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
````

Replaces the Quickstart section body of the core template; keep the agent prompt below it.

## variant: docker

````markdown
<!-- block:quickstart · Docker -->
Requires Docker.

```sh
docker run --rm {{image_name}}:{{image_tag}} {{run_args}}
```
<!-- slot: image_name and image_tag come from the Dockerfile, compose file or registry workflow in the repo. -->
````

Replaces the "Run it yourself" commands of the core template.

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

Then ask your agent: "List the tools the {{server_name}} server provides."
<!-- slot: command and args are copied from the repo's own MCP setup docs or manifest. -->
````

Replaces the agent prompt of the core template.
