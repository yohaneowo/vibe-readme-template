<!-- PROFILE.full.md v0.2 · profile track, full layout: the seven profile styles of iuricode/readme-template (perfil/exemplo-01.md to exemplo-07.md). -->
<!-- Each style, assembled as in the source, is also a file of its own: templates/profile-styles/style-01.md to style-07.md. -->
<!-- Here: one section of each kind the seven styles use, each once; pick one style and keep only its sections, in this order. Delete every other section with its marker. -->
<!--   01 illustration-intro, contact-badges-html (5 badges) · 02 code-intro · 03 stats-beside-intro · 04 work-experience -->
<!--   05 greeting-emoji, skill-icons (ends with ---), stats card (unlinked) · 06 visitor counter, about-bullets, -->
<!--   skill-badges-grouped, stats card in HTML, contact-badges (3 badges) · 07 greeting-emoji (heading only, without emoji), dashboard table, centered visitor counter -->
<!-- Repeated entries appear in short form: 1 work-experience entry, 2 skill icons, 2 skill groups with 3 badges. Repeat an entry as the style needs, or copy -->
<!-- templates/profile-styles/style-0N.md for the style complete as in the source (style-04: 3 entries, style-05: 12 icons, style-06: 22 skill badges in 4 groups). -->
<!-- Caps: blocks/INDEX.md, override 12, full profile (checked by reading). This file as a whole has 12 badges and 8 live widgets; one style kept stays within the caps. -->
<!-- GitHub shows this file on your profile page when it is README.md in the root of a public repository named after your user name. -->
<!-- Heading emoji: blocks/INDEX.md, override 9. -->

<!-- block:stats-cards · visitor counter -->
![Profile visitor count][visitor-count]

<!-- block:profile · greeting with emoji lines -->
## 💜 Hello, my name is {{display_name}}

{{intro_sentence}}

🔭 {{project_sentence}}

💬 {{contact_sentence}}

---

<!-- block:profile · illustration and intro -->
<img src="{{illustration_path}}" alt="{{illustration_alt}}" width="400" align="right">

<p align="left">
  {{intro_sentence}}<br>
  {{current_work_sentence}}
</p>

<p align="left">
  🦄 Languages: <strong>{{languages}}</strong>
</p>

<p align="left">
  💼 Tools: <strong>{{tools}}</strong>
</p>

<p align="left">
  💌 {{contact_prompt}} ⤵️
</p>

<!-- block:profile · contact badges in HTML -->
<p align="left">
  <a href="mailto:{{contact_email}}" title="Gmail">
  <img src="https://img.shields.io/badge/-Gmail-FF0000?style=flat-square&labelColor=FF0000&logo=gmail&logoColor=white" alt="Gmail"/></a>
  <a href="https://www.linkedin.com/in/{{linkedin_username}}" title="LinkedIn">
  <img src="https://img.shields.io/badge/-Linkedin-0e76a8?style=flat-square" alt="LinkedIn"/></a>
  <a href="https://wa.me/{{whatsapp_number}}" title="WhatsApp">
  <img src="https://img.shields.io/badge/-WhatsApp-25d366?style=flat-square&labelColor=25d366&logo=whatsapp&logoColor=white" alt="WhatsApp"/></a>
  <a href="https://facebook.com/{{facebook_username}}" title="Facebook">
  <img src="https://img.shields.io/badge/-Facebook-3b5998?style=flat-square&labelColor=3b5998&logo=facebook&logoColor=white" alt="Facebook"/></a>
  <a href="https://instagram.com/{{instagram_username}}" title="Instagram">
  <img src="https://img.shields.io/badge/-Instagram-DF0174?style=flat-square&labelColor=DF0174&logo=instagram&logoColor=white" alt="Instagram"/></a>
</p>

<!-- block:profile · intro as code -->
```js
import Developer from "{{github_user}}";

class AboutMe extends Developer {
  name = "{{display_name}}";
  area = "{{area}}";
  work = "{{workplace}}";
  location = "{{location}}";
}

class Skills extends Developer {
  languages = [{{languages_list}}];
  libraries = [{{libraries_list}}];
  frameworks = [{{frameworks_list}}];
}
```

<!-- block:profile · stats card beside intro -->
<img align="right" src="https://github-stats-extended.vercel.app/api?username={{github_user}}&show_icons=true&title_color={{title_color}}&text_color={{text_color}}&icon_color={{icon_color}}&bg_color={{bg_color}}&cache_seconds={{cache_seconds}}" alt="GitHub stats card">

### Hello, my name is {{display_name}}

<img src="https://img.shields.io/static/v1?label=Overview&message={{display_name}}&color={{bg_color}}&style=for-the-badge&logo=GitHub" alt="Overview badge">

<p>Working at {{workplace}}<br/> I am a {{stack}} developer</p>

<!-- block:profile · work experience -->
### Work experience

Below is an overview of my most recent work experience:

[<img align="left" height="94" width="94" alt="{{company_1}} logo" src="https://github.com/{{company_1_github}}.png"/>][company-1]

**{{role_1}}** \
[**{{company_1}}**][company-1] • {{employment_type_1}} \
Languages & Technologies: `{{tech_1a}}`, `{{tech_1b}}` \
Featured projects: [{{project_1}}][project-1]
<br/>
<br/>

Find me on [LinkedIn][linkedin-link] for a detailed description of my work experience, education and certifications.

<!-- block:profile · about me bullets -->
## About me

- 🤔 {{exploring_sentence}}
- 🎓 Studying {{course}} at {{school}}.
- 💼 Working as {{role}} at {{company}}.
- 🌱 Learning more about {{learning_topics}}.

<!-- block:profile · skill icons -->
## 🚀 My Skills

<code><img height="32" src="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/{{topic_1}}/{{topic_1}}.png" alt="{{skill_1}}"/></code>
<code><img height="32" src="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/{{topic_2}}/{{topic_2}}.png" alt="{{skill_2}}"/></code>

---

<!-- block:profile · skill badges by group -->
## My Skills

**{{group_1}}**

![{{skill_1}}][skill-1]
![{{skill_2}}][skill-2]

**{{group_2}}**

![{{skill_3}}][skill-3]

<!-- block:stats-cards · stats card -->
## ⭐ GitHub Stats

![GitHub Stats][stats-card]

<!-- block:stats-cards · stats card in HTML -->
<a href="https://github.com/{{github_user}}" title="{{display_name}} on GitHub">
  <img height="180" src="https://github-stats-extended.vercel.app/api?username={{github_user}}&theme={{theme}}&show_icons=true" alt="GitHub stats" />
</a>

<!-- block:stats-cards · dashboard table -->
### ⚙️ GitHub stats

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

---

<!-- block:stats-cards · centered visitor counter -->
<div align="center">
  <h3><b>📍 Profile visitors</b></h3>
</div>

<p align="center">
  <img src="https://komarev.com/ghpvc/?username={{github_user}}&label=Visitors&color={{color}}" alt="Number of profile visitors" />
</p>

<!-- block:profile · contact badges -->
## Where to find me

[![LinkedIn][linkedin-badge]][linkedin-link]
[![Email][email-badge]][email-link]
[![GitHub followers][followers-badge]][github-link]

<!-- Reference links: every Markdown link URL in this file is declared once, here. -->
[visitor-count]: https://komarev.com/ghpvc/?username={{github_user}}&color={{color}}
[company-1]: {{company_1_url}}
[project-1]: {{project_1_url}}
[skill-1]: https://img.shields.io/badge/-{{skill_1_label}}-333333?style=flat&logo={{skill_1_logo}}
[skill-2]: https://img.shields.io/badge/-{{skill_2_label}}-333333?style=flat&logo={{skill_2_logo}}
[skill-3]: https://img.shields.io/badge/-{{skill_3_label}}-333333?style=flat&logo={{skill_3_logo}}
[stats-card]: https://github-stats-extended.vercel.app/api?username={{github_user}}&show_icons=true
[linkedin-badge]: https://img.shields.io/badge/-{{linkedin_username}}-blue?style=flat-square
[linkedin-link]: {{linkedin_url}}
[email-badge]: https://img.shields.io/badge/-{{contact_email_label}}-006bed?style=flat-square&logo=Gmail&logoColor=white
[email-link]: mailto:{{contact_email}}
[followers-badge]: https://img.shields.io/github/followers/{{github_user}}?label=follow&style=social
[github-link]: https://github.com/{{github_user}}
