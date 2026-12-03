# about

## variant: screenshot-and-reasons

````markdown
<!-- block:about · screenshot and reasons -->
## About The Project

[![{{screenshot_alt}}][product-screenshot]][product-url]

{{about_paragraph}}

Here's why:
* {{reason_1}}
* {{reason_2}}
* {{reason_3}}

[product-screenshot]: {{screenshot_path}}
[product-url]: {{product_url}}
````

The screenshot is a file committed to the repository. Each reason states a problem the project addresses, from its docs.

## variant: blockquote-intro

````markdown
<!-- block:about · blockquote intro -->
> {{intro_lines}}
<!-- slot: intro_lines = 2 or 3 lines on what the project does, taken from its docs or manifest description. -->
````

Goes under the title, the badges and the demo image.
