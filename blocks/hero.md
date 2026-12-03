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
