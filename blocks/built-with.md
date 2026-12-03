# built-with

## variant: badge-list

````markdown
<!-- block:built-with · badge list -->
### Built With

* [![{{tech_1}}][tech-1-badge]][tech-1-url]
* [![{{tech_2}}][tech-2-badge]][tech-2-url]
* [![{{tech_3}}][tech-3-badge]][tech-3-url]

[tech-1-badge]: https://img.shields.io/badge/{{tech_1_label}}-{{tech_1_color}}?style=for-the-badge&logo={{tech_1_logo}}&logoColor={{tech_1_logo_color}}
[tech-1-url]: {{tech_1_url}}
[tech-2-badge]: https://img.shields.io/badge/{{tech_2_label}}-{{tech_2_color}}?style=for-the-badge&logo={{tech_2_logo}}&logoColor={{tech_2_logo_color}}
[tech-2-url]: {{tech_2_url}}
[tech-3-badge]: https://img.shields.io/badge/{{tech_3_label}}-{{tech_3_color}}?style=for-the-badge&logo={{tech_3_logo}}&logoColor={{tech_3_logo_color}}
[tech-3-url]: {{tech_3_url}}
````

One line per major framework or library named in a manifest; add-ons go under Acknowledgments.
Copy each badge URL from docs/BADGE-CATALOG.md. How these badges are counted: blocks/INDEX.md, override 2.
