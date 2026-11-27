---
layout: default
title: Home
---

<h1>{{ site.title }}</h1>

<p class="lead">We study how to build and use AI that is good for learners and for the planet. The lab brings together research on the environmental cost of AI and research on using AI well in teaching, reading, and scholarship.</p>

## Research areas

<div class="grid">
  <div class="card">
    <h3>Sustainable AI</h3>
    <p class="meta">Led by Wenkai Guan</p>
    <p>Measuring and reducing the energy footprint of AI, from chips to data centers, and showing that capable models can run on modest, efficient hardware.</p>
  </div>
  <div class="card">
    <h3>Responsible AI in Education and Scholarship</h3>
    <p class="meta">Led by Mark Collier</p>
    <p>AI tools for learning, reading, and research that make their reasoning visible and support students' and scholars' own thinking.</p>
  </div>
</div>

<p><a href="{{ '/projects/' | relative_url }}">See our projects →</a></p>

## At Morris, and across the University

<p>Morris generates much of its own electricity from wind and solar, which makes it a natural home for research on sustainable AI. The lab is part of the University of Minnesota's wider AI community. Co-director Mark Collier is a member of the University's <a href="https://dsai-hub.umn.edu/">AI Hub</a>, and our work draws on University resources such as the <a href="https://msi.umn.edu/">Minnesota Supercomputing Institute</a>.</p>

## News

<ul class="news-list">
  {% for post in site.posts limit:3 %}
  <li>
    <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: "%B %-d, %Y" }}</time>
    <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
  </li>
  {% endfor %}
</ul>

<div class="callout">
  <p><strong>Students:</strong> interested in AI research? Students from any major are welcome. <a href="{{ '/join/' | relative_url }}">Find out how to get involved.</a></p>
</div>
