---
layout: default
title: Projects
permalink: /projects/
---

# Projects

{% assign areas = "education|Responsible AI in Education and Scholarship,sustainable|Sustainable AI" | split: "," %}
{% for pair in areas %}
{% assign parts = pair | split: "|" %}
{% assign area_projects = site.data.projects | where: "area", parts[0] %}

## {{ parts[1] }}

<div class="grid">
  {% for project in area_projects %}
  <div class="card">
    <h3>{{ project.title }}</h3>
    <p class="meta">Lead: {{ project.lead }}{% if project.status and project.status != "" %} <span class="tag">{{ project.status }}</span>{% endif %}</p>
    <p>{{ project.summary }}</p>
    <div class="links">
      {% if project.site != "" %}<a href="{{ project.site }}">Visit the project</a>{% endif %}
      {% if project.repo != "" %}<a href="{{ project.repo }}">Code on GitHub</a>{% endif %}
    </div>
  </div>
  {% endfor %}
</div>
{% endfor %}
