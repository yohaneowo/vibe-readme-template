# toc

## variant: collapsible

````markdown
<!-- block:toc · collapsible -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>
<!-- slot: one <li> per heading the README keeps, in the same order, except the headings blocks/INDEX.md override 8 leaves out; each href is that heading's GitHub anchor. -->
````

Goes after the hero. Delete the `<li>` of every section the README does not have.

## variant: link-list

````markdown
<!-- block:toc · link list -->
## Menu

- [{{section_1}}][toc-1]
- [{{section_2}}][toc-2]
- [{{section_3}}][toc-3]

[toc-1]: #{{section_1_anchor}}
[toc-2]: #{{section_2_anchor}}
[toc-3]: #{{section_3_anchor}}
````

One line per `##` section, in order. The anchor is the heading in lower case, spaces as hyphens, punctuation removed.
