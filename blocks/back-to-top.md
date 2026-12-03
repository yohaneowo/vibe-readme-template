# back-to-top

## variant: readme-top-anchor

````markdown
<!-- block:back-to-top · readme-top anchor -->
<a id="readme-top"></a>

<p align="right">(<a href="#readme-top">back to top</a>)</p>
````

The marker and the anchor line go first in the README. The link line goes at the end of each `##` section.
`id="readme-top"` on this one `<a>` is the only `id` the kit allows. See docs/RENDERING.md for how GitHub renders it.

## variant: readme-top-name

````markdown
<!-- block:back-to-top · readme-top name anchor -->
<a name="readme-top"></a>

<p align="right">(<a href="#readme-top">back to top</a>)</p>
````

Same placement. GitHub Docs document `<a name="...">` as a custom anchor that links work with; see docs/RENDERING.md.
