<!-- style-06.md · full profile, iuricode/readme-template perfil/exemplo-06.md: visitor counter, about me, grouped skill badges, stats card and contact badges. Built from blocks/profile.md and blocks/stats-cards.md. -->
<!-- Copy to README.md in the root of a public repository named after your GitHub user name: GitHub shows that file on your profile page. Fill every double-brace slot; delete every "slot:" comment. -->
<!-- Caps: blocks/INDEX.md, override 12, full profile (checked by reading). 25 badges (22 skills, 3 contact), 2 live widgets. -->

<!-- block:stats-cards · visitor counter -->
![Profile visitor count][visitor-count]

<!-- block:profile · about me bullets -->
## About me

- 🤔 {{exploring_sentence}}
- 🎓 Studying {{course}} at {{school}}.
- 💼 Working as {{role}} at {{company}}.
- 🌱 Learning more about {{learning_topics}}.

<!-- block:profile · skill badges by group -->
## My Skills

**Applications and data**

![{{skill_1}}][skill-1]
![{{skill_2}}][skill-2]
![{{skill_3}}][skill-3]
![{{skill_4}}][skill-4]
![{{skill_5}}][skill-5]
![{{skill_6}}][skill-6]
![{{skill_7}}][skill-7]
![{{skill_8}}][skill-8]
![{{skill_9}}][skill-9]
![{{skill_10}}][skill-10]

**Utilities**

![{{skill_11}}][skill-11]
![{{skill_12}}][skill-12]

**DevOps**

![{{skill_13}}][skill-13]
![{{skill_14}}][skill-14]
![{{skill_15}}][skill-15]
![{{skill_16}}][skill-16]
![{{skill_17}}][skill-17]

**Development tools**

![{{skill_18}}][skill-18]
![{{skill_19}}][skill-19]
![{{skill_20}}][skill-20]
![{{skill_21}}][skill-21]
![{{skill_22}}][skill-22]
<!-- slot: badge URLs, in the same groups and order: docs/BADGE-CATALOG.md, "Profile skill badges". Delete the skills you do not use. -->

<br/>

<!-- block:stats-cards · stats card in HTML -->
<a href="https://github.com/{{github_user}}" title="{{display_name}} on GitHub">
  <img height="180" src="https://github-stats-extended.vercel.app/api?username={{github_user}}&theme=dracula&show_icons=true" alt="GitHub stats" />
</a>

<!-- block:profile · contact badges -->
## Where to find me

[![LinkedIn][linkedin-badge]][linkedin-link]
[![Email][email-badge]][email-link]
[![GitHub followers][followers-badge]][github-link]
<!-- slot: in a badge message, write "-" as "--" and a space as %20. Use only an address the owner chose to publish. -->

[visitor-count]: https://komarev.com/ghpvc/?username={{github_user}}&color=006bed
[skill-1]: {{skill_1_badge_url}}
[skill-2]: {{skill_2_badge_url}}
[skill-3]: {{skill_3_badge_url}}
[skill-4]: {{skill_4_badge_url}}
[skill-5]: {{skill_5_badge_url}}
[skill-6]: {{skill_6_badge_url}}
[skill-7]: {{skill_7_badge_url}}
[skill-8]: {{skill_8_badge_url}}
[skill-9]: {{skill_9_badge_url}}
[skill-10]: {{skill_10_badge_url}}
[skill-11]: {{skill_11_badge_url}}
[skill-12]: {{skill_12_badge_url}}
[skill-13]: {{skill_13_badge_url}}
[skill-14]: {{skill_14_badge_url}}
[skill-15]: {{skill_15_badge_url}}
[skill-16]: {{skill_16_badge_url}}
[skill-17]: {{skill_17_badge_url}}
[skill-18]: {{skill_18_badge_url}}
[skill-19]: {{skill_19_badge_url}}
[skill-20]: {{skill_20_badge_url}}
[skill-21]: {{skill_21_badge_url}}
[skill-22]: {{skill_22_badge_url}}
[linkedin-badge]: https://img.shields.io/badge/-{{linkedin_username}}-blue?style=flat-square
[linkedin-link]: {{linkedin_url}}
[email-badge]: https://img.shields.io/badge/-{{contact_email_label}}-006bed?style=flat-square&logo=Gmail&logoColor=white
[email-link]: mailto:{{contact_email}}
[followers-badge]: https://img.shields.io/github/followers/{{github_user}}?label=follow&style=social
[github-link]: https://github.com/{{github_user}}
