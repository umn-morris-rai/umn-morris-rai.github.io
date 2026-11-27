---
layout: default
title: People
permalink: /people/
---

# People

## Co-directors

<div class="grid">
  {% assign directors = site.data.people | where: "group", "directors" %}
  {% for person in directors %}
  <div class="card">
    <h3>{{ person.name }}</h3>
    <p class="meta">{{ person.role }}{% if person.title != "" %} · {{ person.title }}{% endif %}</p>
    <p><span class="tag">{{ person.focus }}</span></p>
    <p>{{ person.bio }}</p>
    <div class="links">
      {% if person.website != "" %}<a href="{{ person.website }}">Profile</a>{% endif %}
      {% if person.github != "" %}<a href="https://github.com/{{ person.github }}">GitHub</a>{% endif %}
      {% if person.email != "" %}<a href="mailto:{{ person.email }}">Email</a>{% endif %}
    </div>
  </div>
  {% endfor %}
</div>

## Student researchers

{% assign students = site.data.people | where: "group", "students" %}
{% if students.size > 0 %}
<div class="grid">
  {% for person in students %}
  <div class="card">
    <h3>{{ person.name }}</h3>
    <p class="meta">{{ person.role }}{% if person.title != "" %} · {{ person.title }}{% endif %}</p>
    <p>{{ person.bio }}</p>
    <div class="links">
      {% if person.website != "" %}<a href="{{ person.website }}">Website</a>{% endif %}
      {% if person.github != "" %}<a href="https://github.com/{{ person.github }}">GitHub</a>{% endif %}
    </div>
  </div>
  {% endfor %}
</div>
{% else %}
<p class="muted">We are welcoming our first student researchers. <a href="{{ '/join/' | relative_url }}">Interested?</a></p>
{% endif %}
