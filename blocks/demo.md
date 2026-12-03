# demo

## variant: single-image

````markdown
<!-- block:demo · single image -->
![{{alt_text}}][demo-image]

[demo-image]: {{image_path}}
````

## variant: light-dark-pair

````markdown
<!-- block:demo · light and dark pair -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="{{dark_image_path}}">
  <img src="{{light_image_path}}" alt="{{alt_text}}" width="{{width}}">
</picture>
````

Paths sit inline because reference links do not work inside HTML attributes.

## variant: grid

````markdown
<!-- block:demo · grid -->
![{{alt_1}}][demo-1]

<details>
<summary>More screenshots</summary>

| {{caption_2}} | {{caption_3}} |
| --- | --- |
| ![{{alt_2}}][demo-2] | ![{{alt_3}}][demo-3] |

</details>

[demo-1]: {{image_path_1}}
[demo-2]: {{image_path_2}}
[demo-3]: {{image_path_3}}
````

One image stays visible. The grid inside `<details>` holds up to three more, in two or three columns.

## variant: terminal-capture

````markdown
<!-- block:demo · terminal capture -->
```console
$ {{command}}
{{observed_output}}
```
<!-- slot: observed_output is pasted from a run of this command, not written by hand. -->
````

For a recorded GIF or SVG file, use the single-image variant.

## variant: html-image

````markdown
<!-- block:demo · HTML image -->
<img src="{{image_path}}" alt="{{alt_text}}">
````

The image is a committed file; its path sits inline in `src`.
