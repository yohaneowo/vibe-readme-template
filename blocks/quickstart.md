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

## variant: getting-started

````markdown
<!-- block:quickstart · getting started -->
## Getting Started

{{getting_started_sentence}}

### Prerequisites

* {{prerequisite_1}}
  ```sh
  {{prerequisite_1_command}}
  ```

### Installation

1. {{setup_step_1}}
2. Clone the repo
   ```sh
   git clone {{repo_url}}.git
   ```
3. {{install_step}}
   ```sh
   {{install_command}}
   ```
4. Change git remote url to avoid accidental pushes to base project
   ```sh
   git remote set-url origin {{your_fork_url}}
   git remote -v # confirm the changes
   ```
````

Full track. Replaces the `## Quickstart` heading and everything down to the next `##` heading.
Delete step 1 if the project needs no setup before cloning. Every command needs a source, as in agent/COMPOSE.md.

## variant: per-os-install

````markdown
<!-- block:quickstart · prerequisites and per-OS install -->
## 💻 Prerequisites

Before you start, check that you meet the following requirements:

- You have installed {{runtime_and_version}}.
- You have a {{supported_os}} machine.
- You have read [{{guide_name}}][guide].

## 🚀 Installing {{project_name}}

To install {{project_name}}, follow these steps:

Linux and macOS:

```bash
{{install_command_unix}}
```

Windows:

```powershell
{{install_command_windows}}
```

## ☕ Using {{project_name}}

To use {{project_name}}, follow these steps:

```bash
{{usage_example}}
```

[guide]: {{guide_url}}
````

Full track. Replaces the `## Quickstart` and `## Usage` sections. Keep the heading emoji only when the user asked for them.
