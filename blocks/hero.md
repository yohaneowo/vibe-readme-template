# hero

## variant: text-only

````markdown
<!-- block:hero · text-only -->
# {{project_name}}

**{{one_sentence}}**

[Quickstart][quickstart] · [Docs][docs] · [Changelog][changelog] · [Report a bug][issues]
````

Identical to the core template text, which is the default variant.
Replaces everything from the hero marker through the nav-link row.

## variant: logo-light-dark

````markdown
<!-- block:hero · logo with light and dark files -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="{{logo_dark_path}}">
  <img src="{{logo_light_path}}" alt="{{project_name}} logo" width="{{logo_width}}">
</picture>

# {{project_name}}

**{{one_sentence}}**

[Quickstart][quickstart] · [Docs][docs] · [Changelog][changelog] · [Report a bug][issues]
<!-- slot: both logo paths are relative to README.md and point at committed files. -->
````

Replaces everything from the hero marker through the nav-link row.
Paths sit inline in `srcset` and `src` because reference links do not work inside HTML attributes.
Without theme switching the reader sees the `<img>` file only; see docs/RENDERING.md.

## variant: banner

````markdown
<!-- block:hero · wide banner -->
<img src="{{banner_path}}" alt="{{banner_alt}}" width="{{banner_width}}">

# {{project_name}}

**{{one_sentence}}**

[Quickstart][quickstart] · [Docs][docs] · [Changelog][changelog] · [Report a bug][issues]
<!-- slot: banner_alt describes the image, not the project. -->
````

Replaces everything from the hero marker through the nav-link row.

## variant: centered-logo-links

````markdown
<!-- block:hero · centered logo and links -->
<br />
<div align="center">
  <a href="{{repo_url}}">
    <img src="{{logo_path}}" alt="Logo" width="80" height="80">
  </a>

  <h3 align="center">{{project_name}}</h3>

  <p align="center">
    {{one_sentence}}
    <br />
    <a href="{{docs_url}}"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="{{demo_url}}">View Demo</a>
    &middot;
    <a href="{{repo_url}}/issues/new?labels=bug&template=bug-report---.md">Report Bug</a>
    &middot;
    <a href="{{repo_url}}/issues/new?labels=enhancement&template=feature-request---.md">Request Feature</a>
  </p>
</div>
````

Full track. Replaces the core hero, including its `<div align="center">`. The logo is a committed file.
The `template=` names must match files in .github/ISSUE_TEMPLATE; otherwise delete `&template=...` from both links.

## variant: title-only

````markdown
<!-- block:hero · title only -->
# {{project_name}}
````

Full track. The sentence about the project then comes from an `about` block below the badges.

## variant: centered-title-nav

````markdown
<!-- block:hero · centered title and nav row -->
<div align="center">

# {{title_emoji}} {{project_name}}

**{{tagline}}**<br/>
{{second_line}}

<!-- slot: the badges hook goes here, marker included: badges · community in the source. -->

[{{nav_1}}][nav-1] · [{{nav_2}}][nav-2] · [{{nav_3}}][nav-3] · [{{nav_4}}][nav-4] · [{{nav_5}}][nav-5] · [{{nav_6}}][nav-6]

</div>

---

[nav-1]: {{nav_1_path}}
[nav-2]: {{nav_2_path}}
[nav-3]: {{nav_3_path}}
[nav-4]: {{nav_4_path}}
[nav-5]: {{nav_5_path}}
[nav-6]: {{nav_6_path}}
````

Full track. The header of iuricode's `README.md`: bold tagline, a second line after `<br/>`, badges, then up to 6 nav links.
Each nav link points at a folder or file that exists. Delete `{{title_emoji}} ` unless the user asked for emoji headings.
