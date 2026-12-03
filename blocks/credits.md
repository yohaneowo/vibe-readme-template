# credits

## variant: contributors-link

````markdown
<!-- block:credits · contributors -->
## Contributors

See the [contributor list][contributors-url].

[contributors-url]: {{repo_url}}/graphs/contributors
````

## variant: acknowledgments

````markdown
<!-- block:credits · acknowledgments -->
## Acknowledgments

- [{{upstream_1}}][ack-1]: {{reason_1}}
- [{{upstream_2}}][ack-2]: {{reason_2}}

[ack-1]: {{upstream_1_url}}
[ack-2]: {{upstream_2_url}}
````

Each reason says what this project took or learned from that work.

## variant: citation

````markdown
<!-- block:credits · citation -->
## Citation

Citation metadata is in [CITATION.cff][citation].

[citation]: CITATION.cff
````

## variant: sponsors

````markdown
<!-- block:credits · funding -->
## Funding

Funding options are listed in [.github/FUNDING.yml][funding].

[funding]: .github/FUNDING.yml
````

## variant: top-contributors-image

````markdown
<!-- block:credits · top contributors image -->
### Top contributors:

<a href="{{repo_url}}/graphs/contributors">
  <img src="https://contrib.rocks/image?repo={{owner}}/{{repo}}" alt="contrib.rocks image" />
</a>
````

Full track. A live image from contrib.rocks, a third-party service; it goes at the end of the Contributing section.

## variant: avatar-table

````markdown
<!-- block:credits · avatar table -->
## Collaborators

We thank the following people who contributed to this project:

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/{{login_1}}" title="{{name_1}} on GitHub">
        <img src="https://github.com/{{login_1}}.png" width="100" alt="Photo of {{name_1}} on GitHub"/><br>
        <sub>
          <b>{{name_1}}</b>
        </sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/{{login_2}}" title="{{name_2}} on GitHub">
        <img src="https://github.com/{{login_2}}.png" width="100" alt="Photo of {{name_2}} on GitHub"/><br>
        <sub>
          <b>{{name_2}}</b>
        </sub>
      </a>
    </td>
  </tr>
</table>
````

Full track. One `<td>` per contributor from the git history or the contributors graph; avatars come from github.com.

## variant: resource-list

````markdown
<!-- block:credits · resource list -->
## Acknowledgments

* [{{resource_1}}][res-1]
* [{{resource_2}}][res-2]
* [{{resource_3}}][res-3]

[res-1]: {{resource_1_url}}
[res-2]: {{resource_2_url}}
[res-3]: {{resource_3_url}}
````

Full track. Resources the project used, as plain links; the acknowledgments variant adds a reason to each.

## variant: credits-licence-note

````markdown
<!-- block:credits · credits with licence note -->
## Credits

This project was built from ideas and tools of other projects:

- [{{project_1}}][credit-1]
- [{{project_2}}][credit-2]
- [{{project_3}}][credit-3]

The content of [`{{adapted_path}}`][adapted-path] is adapted from [{{adapted_source}}][adapted-source], available under the [{{adapted_licence}}][adapted-licence] licence.

[credit-1]: {{project_1_url}}
[credit-2]: {{project_2_url}}
[credit-3]: {{project_3_url}}
[adapted-path]: {{adapted_path}}
[adapted-source]: {{adapted_source_url}}
[adapted-licence]: {{adapted_licence_url}}
````

Full track. iuricode's Credits section: linked projects and a note on the licence of adapted content.
Delete the last paragraph when nothing in the repository is adapted from another source.
