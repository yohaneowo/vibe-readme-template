<!-- style-02.md · full profile, iuricode/readme-template perfil/exemplo-02.md: introduction written as JavaScript classes. Built from blocks/profile.md. -->
<!-- Copy to README.md in the root of a public repository named after your GitHub user name: GitHub shows that file on your profile page. Fill every double-brace slot; delete every "slot:" comment. -->
<!-- Caps: blocks/INDEX.md, override 12, full profile (checked by reading). No badges, no live widgets. -->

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
<!-- slot: each list holds quoted names, for example "Python", "Go". -->
