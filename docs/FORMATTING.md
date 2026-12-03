# Formatting on GitHub: result and code

Each example below shows what GitHub renders and, right after it, the Markdown that produces it, ready to copy. This is the
teaching layout of iuricode/readme-template `avancado/readme.md`, written anew for this kit. The snippets that go into a
README are in [blocks/callouts.md][callouts], [blocks/architecture.md][architecture] and [blocks/map.md][map]; what GitHub
documents about each construct is in [docs/RENDERING.md][rendering].

## Alerts

An alert is a blockquote whose first line names its type. GitHub shows each type with its own colour and icon.

> [!NOTE]
> Information a reader should notice even when skimming.

> [!TIP]
> Advice that helps the reader do something better.

> [!IMPORTANT]
> Information the reader needs to reach the goal.

> [!WARNING]
> Urgent information that needs attention to avoid a problem.

> [!CAUTION]
> The risks or negative outcomes of an action.

The code of the alerts above:

```md
> [!NOTE]
> Information a reader should notice even when skimming.

> [!TIP]
> Advice that helps the reader do something better.

> [!IMPORTANT]
> Information the reader needs to reach the goal.

> [!WARNING]
> Urgent information that needs attention to avoid a problem.

> [!CAUTION]
> The risks or negative outcomes of an action.
```

Write the type on the first line of the blockquote and the text on the next line, which also starts with `>`.

## Collapsed section

Content inside `<details>` stays hidden until the reader opens it. `<summary>` holds the label shown next to the arrow.

<details>

<summary>Collapsed section label</summary>

### A heading inside the section

Text inside a collapsed section.

```ruby
puts "Hello, world"
```

</details>

The code of the section above:

`````md
<details>

<summary>Collapsed section label</summary>

### A heading inside the section

Text inside a collapsed section.

```ruby
puts "Hello, world"
```

</details>
`````

> [!IMPORTANT]
> Leave a blank line after `</summary>` and another before `</details>`. Without them the Markdown inside may not render.

## Mermaid diagram

A fenced code block with the language `mermaid` renders as a diagram. This flowchart has four nodes:

```mermaid
graph TD;
    A-->B;
    A-->C;
    B-->D;
    C-->D;
```

The code of the diagram above:

````md
```mermaid
graph TD;
    A-->B;
    A-->C;
    B-->D;
    C-->D;
```
````

## Map

A fenced code block with the language `geojson` or `topojson` renders as an interactive map. This GeoJSON polygon is the
source's example:

```geojson
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "id": 1,
      "properties": {
        "ID": 0
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[-90, 35], [-90, 30], [-85, 30], [-85, 35], [-90, 35]]]
      }
    }
  ]
}
```

The code of the map above:

````md
```geojson
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "id": 1,
      "properties": {
        "ID": 0
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[-90, 35], [-90, 30], [-85, 30], [-85, 35], [-90, 35]]]
      }
    }
  ]
}
```
````

The source names TopoJSON as the second format and gives no example of it; the kit's `map · topojson` snippet takes a
TopoJSON document from a file in the repository.

The Mermaid flowchart and the GeoJSON polygon are the examples of iuricode's `avancado/readme.md`, which adapts them from
[GitHub Docs][github-docs] under the [CC BY 4.0][cc-by] licence. The prose on this page is written for the kit.

[github-docs]: https://github.com/github/docs
[cc-by]: https://github.com/github/docs/blob/main/LICENSE
[callouts]: ../blocks/callouts.md
[architecture]: ../blocks/architecture.md
[map]: ../blocks/map.md
[rendering]: RENDERING.md
