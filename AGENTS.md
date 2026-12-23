# AGENTS.md

An example HTML project, useful for building local-only HTML documentation sites. This is an example of a personal study guide on system design.

## Layout

| Path | Contents |
|---|---|
| `README.md` | Short overview for a human reader. Keep it brief. |
| `docs/index.html` | Home page. One card per section. |
| `docs/site.css` | The only stylesheet, shared by every page. |
| `docs/site.js` | The only script. Adds the TOC button and contents dialog to any page that has a contents box. |
| `docs/core-concepts/`, `docs/key-technologies/`, `docs/patterns/` | The three sections. Each has an `index.html` with one card per page, and the pages themselves. |
| `docs/<section>/img/` | Diagrams for that section's pages. |

## Adding a page

1. Copy an existing page in the same section, such as `docs/core-concepts/caching.html`, and keep its header, the `← Section` link, the contents box, the `↑ Top` link and the `site.js` script tag.
2. Add a card for it to the section's `index.html`.
3. All links are relative and name the file (`../index.html`, not `../`), because the site is opened with `file://`.

## Page structure

Every content page uses the same parts, all styled in `site.css`:

| Part | Markup | Use |
|---|---|---|
| Contents box | `<nav class="toc">` | A nested list linking to every `h2` and every topic. `site.js` copies it into the dialog, so keep it in step with the headings by hand. |
| Section | `<h2 id="...">` | A main section of the page. |
| Topic | `<section class="topic" id="..."><h3>` | One subject inside a section. |
| Summary box | `<dl class="facts">` | The flashcard material. Short labelled rows, usually What, When, Pros, Cons. Use other labels (Cause, Harm, Fixes) when those fit better. |
| Diagram | `<figure class="diagram"><img>` | One image, with alt text that describes what it shows. |
| Table | `<table class="parts">` | Comparisons. Add `grouped` for a table where each entry is a full-width title row followed by a details row. |
| Key insight | `<p class="insight">💡 ...` | The one idea to take from a section. Use rarely. |
| Steps | `<ol class="steps">` | An ordered procedure. |
| Placeholder | `<p class="todo">` | A section that is planned but not written. |

Ids are the heading text in lower case with hyphens. They must be unique on the page and match the contents box links.

A topic reads top to bottom as: summary box, diagram, then a short explanation. The summary box comes first because it is what will go on flashcards.

## Writing

- Clear and concise.
- Lead with what matters: what it is, when to use it, what it costs.
- Spell out every abbreviation where it is introduced.
- Prefer concrete numbers and examples, and say when a number is a rough order of magnitude.
- Use bold sparingly.

## Diagrams

- Hand-written SVG files in the section's `img/` folder, named after the page and numbered in order: `caching-1.svg`, `caching-2.svg`.
- Start from an existing diagram. Its `<style>` block holds the shared palette (the same colours as `site.css`), a dark-mode variant, and the arrow markers.
- Keep them small and simple: a `640` wide view box, a handful of boxes, short upper-case labels in the small monospace style.

## Styling

- Change `site.css` instead of adding inline styles or per-page stylesheets, and reuse an existing class before adding one.
- The type scale is `h1`, `h2`, `h3`, body text and the small monospace `.label`. Do not add sizes.
- Main section headings have no divider lines; spacing separates them.
- Colours come from the CSS variables at the top of `site.css`, which also define dark mode. Do not hard-code colours in pages.
- `site.css` still contains styles from the project it was copied from (map sheets, lenses, repository cards). They are unused here.
