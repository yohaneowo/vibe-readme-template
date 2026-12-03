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
| {{caption_1}} | {{caption_2}} |
| --- | --- |
| ![{{alt_1}}][demo-1] | ![{{alt_2}}][demo-2] |

<details>
<summary>More screenshots</summary>

![{{alt_3}}][demo-3]

</details>

[demo-1]: {{image_path_1}}
[demo-2]: {{image_path_2}}
[demo-3]: {{image_path_3}}
````

Two or three columns. Delete the `<details>` part when there are no further images.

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
