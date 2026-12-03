# Rendering behaviour the kit relies on

Checked on 2026-12-03 against the pages named below. "Verified" means the cited page states the behaviour.
Nothing here was confirmed by rendering test pages on GitHub.

## Verified

| Behaviour | Source |
| --- | --- |
| The `<picture>` element is supported in GitHub Markdown. | [GitHub Docs: Basic writing and formatting syntax, "The Picture element"][basic] |
| Alerts come in five types: NOTE, TIP, IMPORTANT, WARNING, CAUTION. The page advises one or two per article, not placed consecutively, and says alerts cannot be nested within other elements. | [GitHub Docs: Basic writing and formatting syntax, "Alerts"][basic] |
| HTML comments hide their content from rendered Markdown. | [GitHub Docs: Basic writing and formatting syntax, "Hiding content with comments"][basic] |
| `<details>` with `<summary>` makes a collapsed section; the `open` attribute shows it expanded by default. | [GitHub Docs: Organizing information with collapsed sections][collapsed] |
| GitHub builds an outline from section headings. A README is taken from `.github/`, then the root, then `docs/`. Content beyond 500 KiB is truncated. Relative links and image paths are rewritten for the branch being viewed. | [GitHub Docs: About the repository README file][readme] |
| A workflow status badge has the URL `https://github.com/OWNER/REPOSITORY/actions/workflows/WORKFLOW-FILE/badge.svg`. | [GitHub Docs: Adding a workflow status badge][badge] |
| Mermaid diagrams render from a fenced code block with the `mermaid` language identifier, in Markdown files among other places. | [GitHub Docs: Creating diagrams][diagrams] |
| GitHub sanitises rendered HTML and removes `script` tags, inline styles, and `class` or `id` attributes. | [github/markup README][markup] |
| The GFM tagfilter extension filters `title`, `textarea`, `style`, `xmp`, `iframe`, `noembed`, `noframes`, `script` and `plaintext`. | [GFM spec, 6.11 Disallowed Raw HTML (extension)][gfm] |
| AGENTS.md lives at the repository root; nested files are allowed and the closest one to the edited file takes precedence. | [agents.md][agentsmd] |
| Codex concatenates AGENTS.md files from the project root down to the current directory and stops at `project_doc_max_bytes`, 32 KiB by default. | [OpenAI Codex docs: AGENTS.md][codex] |
| By default, Claude Code reads AGENTS.md only when no `CLAUDE.md`, `.claude/CLAUDE.md` or `CLAUDE.local.md` exists in the working directory or above it. The user's `~/.claude/CLAUDE.md`, the organization's managed `CLAUDE.md` and `.claude/rules/` files do not count, and keep loading alongside AGENTS.md. The "Project instructions" setting `claude-md-and-agents-md` makes it read both. Reading AGENTS.md directly needs v2.1.277 or later and is unavailable in some sessions, which read CLAUDE.md files only. A CLAUDE.md that imports AGENTS.md includes it. | [Claude Code docs: memory, "AGENTS.md"][claude] |
| llms.txt is a proposal for a file that helps agents use a website. | [llmstxt.org][llms] |
| `<picture>` with `<source media="(prefers-color-scheme: dark)">` shows a different image for light and dark mode; the `<img>` inside is the fallback when no source matches. | [GitHub Docs: Quickstart for writing on GitHub, "Adding an image to suit your visitors"][quickstart]; generally available since the [GitHub Changelog entry of 2022-08-15][changelog] |

## Not verified

- That `align`, `width`, `height`, `<kbd>` and `<sub>` survive GitHub's sanitiser. GitHub publishes no allowlist; they are widely used in practice.
- That relative paths inside raw HTML `src` and `srcset` attributes are rewritten like Markdown image paths.
- Size or node limits for Mermaid diagrams.
- How Cursor, GitHub Copilot, Gemini CLI or other coding agents load AGENTS.md.
- Whether any coding agent reads a llms.txt file at a repository root.
- How npm, PyPI, crates.io, Docker Hub and editor marketplaces render any of these constructs.

[basic]: https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax
[collapsed]: https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/organizing-information-with-collapsed-sections
[readme]: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes
[badge]: https://docs.github.com/en/actions/how-tos/monitor-workflows/add-a-status-badge
[diagrams]: https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams
[markup]: https://github.com/github/markup
[gfm]: https://github.github.com/gfm/#disallowed-raw-html-extension-
[agentsmd]: https://agents.md/
[codex]: https://learn.chatgpt.com/docs/agent-configuration/agents-md
[claude]: https://code.claude.com/docs/en/memory#agents-md
[llms]: https://llmstxt.org/
[quickstart]: https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/quickstart-for-writing-on-github
[changelog]: https://github.blog/changelog/2022-08-15-specify-theme-context-for-images-in-markdown-ga/
