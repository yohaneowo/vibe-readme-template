<!-- style-07.md · full profile, iuricode/readme-template perfil/exemplo-07.md: a dashboard of stats, top languages and streak cards, and a visitor counter. Built from blocks/profile.md and blocks/stats-cards.md. -->
<!-- Copy to README.md in the root of a public repository named after your GitHub user name: GitHub shows that file on your profile page. Fill every double-brace slot; delete every "slot:" comment. -->
<!-- Caps: blocks/INDEX.md, rule 9, full profile (checked by reading). 4 live widgets. -->
<!-- slot: the emoji in headings stay only when the user asked for emoji headings; otherwise delete each emoji and the space after it. -->

<!-- block:profile · greeting with emoji lines (heading only) -->
## Hello, my name is {{display_name}}

<!-- block:stats-cards · dashboard table -->
### ⚙️ GitHub stats

<table>
  <tr>
    <td>
      <img
        align="left"
        src="https://github-stats-extended.vercel.app/api?username={{github_user}}&theme=dark&hide_border=false&include_all_commits=true"
        alt="GitHub stats"
      />
    </td>
    <td>
      <img
        align="left"
        src="https://github-stats-extended.vercel.app/api/top-langs/?username={{github_user}}&theme=dark&hide_border=false&include_all_commits=true&count_private=true&layout=compact"
        alt="Most used languages"
      />
    </td>
    <td>
      <br />
      <img
        align="left"
        src="https://streak-stats.demolab.com/?user={{github_user}}&theme=dark&hide_border=false"
        alt="Contribution streak"
      />
    </td>
  </tr>
</table>

---

<!-- block:stats-cards · centered visitor counter -->
<div align="center">
  <h3><b>📍 Profile visitors</b></h3>
</div>

<p align="center">
  <img
    src="https://komarev.com/ghpvc/?username={{github_user}}&label=Visitors&color=006bed"
    alt="Number of profile visitors"
  />
</p>
