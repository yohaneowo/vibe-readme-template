<!-- style-01.md · full profile, iuricode/readme-template perfil/exemplo-01.md: introduction beside an illustration, with contact badges. Built from blocks/profile.md. -->
<!-- Copy to README.md in the root of a public repository named after your GitHub user name: GitHub shows that file on your profile page. Fill every double-brace slot; delete every "slot:" comment. -->
<!-- Caps: blocks/INDEX.md, override 12, full profile (checked by reading). 5 badges, no live widgets. The illustration is a file committed to the profile repository. -->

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
<!-- slot: delete the link and badge of a service the owner did not choose to publish. whatsapp_number is the full number with country code, digits only. -->
