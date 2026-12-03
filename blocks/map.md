# map

## variant: geojson

`````markdown
<!-- block:map · GeoJSON -->
```geojson
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[{{lon_1}}, {{lat_1}}], [{{lon_2}}, {{lat_2}}], [{{lon_3}}, {{lat_3}}], [{{lon_1}}, {{lat_1}}]]]
      }
    }
  ]
}
```
`````

GitHub renders a fenced `geojson` block as an interactive map. Coordinates come from a data file in the repository.

## variant: topojson

`````markdown
<!-- block:map · TopoJSON -->
```topojson
{{topojson_document}}
```
`````

Paste a TopoJSON document from a file in the repository. GitHub renders a fenced `topojson` block as a map.
