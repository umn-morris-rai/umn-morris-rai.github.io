# UMN-Morris Responsible AI Lab website

The source of https://umn-morris-rai.github.io. GitHub Pages builds the site from the `main` branch with Jekyll. There is no database, no tracking and no build tool to install; the only script is a small menu toggle.

Each co-director is responsible for the accuracy of the research content associated with their projects. Routine editorial and factual corrections may be made independently. Substantive changes affecting shared Lab content, institutional commitments, or the direction of the Lab are subject to consultation between the co-directors. Publishing happens when a change reaches `main`.

## Where things are

| To change | Edit | Who |
|---|---|---|
| Your profile: title, research interests, biography, links, email | Your own entry in `_data/people.yml` | Each co-director, own entry only |
| Research areas, projects, investigations, project status, project links | `_data/research.yml` | The project's lead |
| Publications and other outputs | `_data/outputs.yml` | The project's lead |
| News | A new file in `_posts/` | Either, with the other's agreement |
| Homepage wording (mission, "At Morris" paragraph, student callout) | `_data/lab.yml` | Both |
| Get involved wording | `_data/get_involved.yml` | Both |
| Accessibility page | `accessibility.md` | Both |
| Menus | `_data/navigation.yml` | Both |
| Site name, subtitle, switches (students, lab email) | `_config.yml` | Both |
| Design (colors, type, layout) | `assets/css/site.css`, `_includes/`, `_layouts/` | Both; follow the approved designs |

## Editing on github.com (no software needed)

1. Open the file on github.com, choose the right branch, and press the pencil icon.
2. Make the change. In `.yml` files, keep the same indentation (two spaces per level, never tabs), and put text that contains a colon (`:`) inside double quotes.
3. Choose **Create a new branch and start a pull request**, describe the change, and ask the other co-director to review it.
4. When both agree, press **Merge**. The live site updates within a few minutes.

If a change breaks the build, GitHub keeps the previous version of the site online. The **Actions** tab shows what went wrong (usually indentation in a `.yml` file).

## Common tasks

**Update your profile.** Edit your entry in `_data/people.yml`. Leave out any field you do not want shown; never type "TBD". Fields that are missing are simply not displayed.

**Add or edit a project.** In `_data/research.yml`, copy an existing project block under the right research area and change it. Set `publish: false` while it is being drafted. The `summary` appears on the People page; `question`, `description` and `status_note` appear on the Projects page. Separate paragraphs in `description` with a blank line.

**Change a project's development status.** Change `status:` (the grey tag, for example `In development`) and `status_note:` (what is ongoing, and what, if anything, has been established).

**Add an approved project website link.** In the project's `links:`, set `url:` to the address and change `approved: false` to `approved: true`. Do this only once the project's lead has approved the external site.

**Publish a news item.** Create `_posts/YYYY-MM-DD-short-title.md`, for example `_posts/2027-02-10-student-poster.md`:

```
---
title: Students present research at the Undergraduate Research Symposium
category: Student opportunity
summary: One sentence that appears on the News page.
---

The text of the announcement. Leave a blank line between paragraphs.
```

Categories: Lab announcement, Research update, Presentation, Publication, Student opportunity. The date comes from the file name.

**Add a student researcher.** Only with the student's agreement. Copy the pattern at the end of `_data/people.yml`, set `publish: true`, and the first time set `show_students: true` in `_config.yml`. Until then the student section does not appear at all.

**Add a publication or other output.** Follow the pattern in `_data/outputs.yml`. It appears on its project's card.

**Hide something quickly.** Set its `publish:` to `false`.

## Previewing changes on your own computer

The preview uses Docker (free) with the same Jekyll version GitHub Pages uses. From this folder:

```
docker run --rm -it -p 127.0.0.1:4000:4000 -v "$PWD":/srv/jekyll -v rai-lab-gems:/usr/local/bundle \
  -w /srv/jekyll ruby:3.3.4 sh -c "bundle install && bundle exec jekyll serve --host 0.0.0.0 --destination /tmp/site"
```

Then open http://localhost:4000. Press Ctrl+C to stop. The first run downloads about 1 GB.

## Restoring a previous version

- **Undo a merged change:** on GitHub, open the merged pull request and press **Revert**, then merge the new pull request it creates.
- **Return to the site as it was before the 2026 redesign:** the tag `pre-redesign-2026-11` holds that version.

History on `main` is never rewritten (no force pushes), so every earlier version can be recovered.

## Licenses

The fonts (Open Sans and Hanken Grotesk) are under the SIL Open Font License 1.1; see `assets/fonts/`.
