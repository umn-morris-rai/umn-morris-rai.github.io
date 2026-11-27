# UMN-Morris Responsible AI Lab website

This repository holds the lab's website: https://umn-morris-rai.github.io

GitHub builds the site automatically whenever a change is committed. The update shows up about one to two minutes later. You can edit everything directly on github.com (open a file, then click the pencil icon) or from your own computer with git.

## Where things are

| To change... | Edit this file |
|---|---|
| People (co-directors and students) | `_data/people.yml` |
| Projects | `_data/projects.yml` |
| Home page text | `index.md` |
| Get involved page | `join.md` |
| Site name, menu, contact email | `_config.yml` |
| Colors and layout | `assets/css/style.css` and `_layouts/default.html` |

## Common tasks

**Add a person.** In `_data/people.yml`, copy an existing block (from `- name:` down to the next blank line), paste it at the end, and change the details. Use `group: students` for student researchers. Leave any field as `""` to hide it.

**Add a project.** In `_data/projects.yml`, copy a block and change it. Set `area` to `education` or `sustainable`. The `repo` and `site` links can point to a repository in a personal account or in this organization.

**Post news.** Add a new file in `_posts/` named `YEAR-MONTH-DAY-short-title.md`, for example `2027-02-10-student-poster.md`. Copy the top section (between the `---` lines) from the existing post and change the title. Then write the post below it.

## Tips

- Spacing matters in the `.yml` files. Keep the same indentation as the existing entries.
- If a change doesn't appear, open the **Actions** tab on GitHub to see whether the build failed and why.
- Lines marked `TODO` are placeholders to fill in before announcing the site.
