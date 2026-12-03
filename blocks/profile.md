# profile

## variant: intro

````markdown
<!-- block:profile · intro -->
{{intro_sentence}}
````

One sentence: what you work on and for whom.

## variant: current-focus

````markdown
<!-- block:profile · current-focus -->
- {{focus_1}}
- {{focus_2}}
````

Each bullet names work a visitor can find in a linked repository.

## variant: project-cards

````markdown
<!-- block:profile · project-cards -->
| Project | What it does | Language |
| --- | --- | --- |
| [{{project_1}}][project-1] | {{project_1_sentence}} | {{project_1_language}} |
| [{{project_2}}][project-2] | {{project_2_sentence}} | {{project_2_language}} |
````

Language comes from the repository's manifest or GitHub's language bar, not from memory.

## variant: contact-pills

````markdown
<!-- block:profile · contact-pills -->
[<kbd>{{contact_1_label}}</kbd>][contact-1] [<kbd>{{contact_2_label}}</kbd>][contact-2]
````

Plain links styled with `<kbd>`; no badge service is needed.

## variant: illustration-intro

````markdown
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
````

Full profile. The illustration is a file committed to the profile repository. Contact badges follow.

## variant: contact-badges-html

````markdown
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
````

Full profile. The source's five services; delete the link and badge of one the owner did not choose to publish.
`whatsapp_number` is the full number with country code, digits only. More services: docs/BADGE-CATALOG.md.

## variant: contact-badges

````markdown
<!-- block:profile · contact badges -->
## Where to find me

[![LinkedIn][linkedin-badge]][linkedin-link]
[![Email][email-badge]][email-link]
[![GitHub followers][followers-badge]][github-link]

[linkedin-badge]: https://img.shields.io/badge/-{{linkedin_username}}-blue?style=flat-square
[linkedin-link]: {{linkedin_url}}
[email-badge]: https://img.shields.io/badge/-{{contact_email_label}}-006bed?style=flat-square&logo=Gmail&logoColor=white
[email-link]: mailto:{{contact_email}}
[followers-badge]: https://img.shields.io/github/followers/{{github_user}}?label=follow&style=social
[github-link]: https://github.com/{{github_user}}
````

Full profile. In a badge label, write `-` as `--` and a space as `%20`.

## variant: code-intro

````markdown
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
````

Full profile. Each list holds quoted names, for example `"Python", "Go"`.

## variant: stats-beside-intro

````markdown
<!-- block:profile · stats card beside intro -->
<img align="right" src="https://github-stats-extended.vercel.app/api?username={{github_user}}&show_icons=true&title_color={{title_color}}&text_color={{text_color}}&icon_color={{icon_color}}&bg_color={{bg_color}}&cache_seconds={{cache_seconds}}" alt="GitHub stats card">

### Hello, my name is {{display_name}}

<img src="https://img.shields.io/static/v1?label=Overview&message={{display_name}}&color={{bg_color}}&style=for-the-badge&logo=GitHub" alt="Overview badge">

<p>Working at {{workplace}}<br/> I am a {{stack}} developer</p>
````

Full profile. The stats card is a live third-party image (GitHub-Stats-Extended). Colours are hex values without `#`.

## variant: work-experience

````markdown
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

[company-1]: {{company_1_url}}
[project-1]: {{project_1_url}}
[linkedin-link]: {{linkedin_url}}
````

Full profile. Repeat the entry from the logo line to `<br/>` per job. Logos are the organisations' GitHub avatars.

## variant: greeting-emoji

````markdown
<!-- block:profile · greeting with emoji lines -->
## 💜 Hello, my name is {{display_name}}

{{intro_sentence}}

🔭 {{project_sentence}}

💬 {{contact_sentence}}

---
````

Full profile. Keep the emoji only when the user asked for emoji headings.

## variant: skill-icons

````markdown
<!-- block:profile · skill icons -->
## 🚀 My Skills

<code><img height="32" src="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/{{topic_1}}/{{topic_1}}.png" alt="{{skill_1}}"/></code>
<code><img height="32" src="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/{{topic_2}}/{{topic_2}}.png" alt="{{skill_2}}"/></code>
<code><img height="32" src="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/{{topic_3}}/{{topic_3}}.png" alt="{{skill_3}}"/></code>

---
````

Full profile. Topic names are in docs/BADGE-CATALOG.md, "Skill icon topics". One line per skill; the source has 12.
The icons are fixed images at a pinned commit, not live widgets (blocks/INDEX.md rule 9). The rule closes the section.

## variant: about-bullets

````markdown
<!-- block:profile · about me bullets -->
## About me

- 🤔 {{exploring_sentence}}
- 🎓 Studying {{course}} at {{school}}.
- 💼 Working as {{role}} at {{company}}.
- 🌱 Learning more about {{learning_topics}}.
````

Full profile. Delete a bullet you cannot fill.

## variant: skill-badges-grouped

````markdown
<!-- block:profile · skill badges by group -->
## My Skills

**{{group_1}}**

![{{skill_1}}][skill-1]
![{{skill_2}}][skill-2]

**{{group_2}}**

![{{skill_3}}][skill-3]

[skill-1]: https://img.shields.io/badge/-{{skill_1_label}}-333333?style=flat&logo={{skill_1_logo}}
[skill-2]: https://img.shields.io/badge/-{{skill_2_label}}-333333?style=flat&logo={{skill_2_logo}}
[skill-3]: https://img.shields.io/badge/-{{skill_3_label}}-333333?style=flat&logo={{skill_3_logo}}
````

Full profile. Groups in the source: applications and data, utilities, DevOps, development tools. URLs: docs/BADGE-CATALOG.md.
