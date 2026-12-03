# stats-cards

## variant: stats-card

````markdown
<!-- block:stats-cards · stats card -->
[![{{github_user}} GitHub stats][stats-card]][stats-source]

[stats-card]: https://github-stats-extended.vercel.app/api?username={{github_user}}&show_icons=true&theme={{theme}}
[stats-source]: https://github.com/stats-organization/github-stats-extended
````

Live third-party service (GitHub-Stats-Extended). Themes and parameters: docs/BADGE-CATALOG.md, "Stats card themes".
Without `show_icons=true` the card shows no icons. An unlinked `![GitHub Stats][stats-card]` is the same card.

## variant: top-languages

````markdown
<!-- block:stats-cards · top languages -->
[![Most used languages][top-langs-card]][stats-source]

[top-langs-card]: https://github-stats-extended.vercel.app/api/top-langs/?username={{github_user}}&layout=compact&theme={{theme}}
[stats-source]: https://github.com/stats-organization/github-stats-extended
````

Add `&hide=html` (comma-separated language names) to leave languages out of the card.

## variant: stats-card-html

````markdown
<!-- block:stats-cards · stats card in HTML -->
<a href="https://github.com/{{github_user}}" title="{{display_name}} on GitHub">
  <img height="180" src="https://github-stats-extended.vercel.app/api?username={{github_user}}&theme={{theme}}&show_icons=true" alt="GitHub stats" />
</a>
````

The card links to the GitHub profile. URLs sit inline because reference links do not work inside HTML attributes.

## variant: dashboard-table

````markdown
<!-- block:stats-cards · dashboard table -->
<table>
  <tr>
    <td>
      <img align="left" src="https://github-stats-extended.vercel.app/api?username={{github_user}}&theme={{theme}}&hide_border=false&include_all_commits=true" alt="GitHub stats" />
    </td>
    <td>
      <img align="left" src="https://github-stats-extended.vercel.app/api/top-langs/?username={{github_user}}&theme={{theme}}&hide_border=false&include_all_commits=true&count_private=true&layout=compact" alt="Most used languages" />
    </td>
    <td>
      <br />
      <img align="left" src="https://streak-stats.demolab.com/?user={{github_user}}&theme={{theme}}&hide_border=false" alt="Contribution streak" />
    </td>
  </tr>
</table>
````

Three live cards side by side: stats, top languages and contribution streak (streak-stats.demolab.com).

## variant: visitor-counter

````markdown
<!-- block:stats-cards · visitor counter -->
![Profile visitor count][visitor-count]

[visitor-count]: https://komarev.com/ghpvc/?username={{github_user}}&color={{color}}
````

Live third-party counter (komarev.com). Add `&label={{label}}` to change the text on the left.

## variant: visitor-counter-centered

````markdown
<!-- block:stats-cards · centered visitor counter -->
<div align="center">
  <h3><b>📍 Profile visitors</b></h3>
</div>

<p align="center">
  <img src="https://komarev.com/ghpvc/?username={{github_user}}&label=Visitors&color={{color}}" alt="Number of profile visitors" />
</p>
````

The emoji in the heading stays only when the user asked for emoji headings.
