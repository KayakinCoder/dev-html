# AGENTS.md

A template for local-only HTML documentation sites: study guides, reference notes, project documentation. The example content is a personal study guide on system design. The design is settled, so copy it as it is and do not redesign it for each new site.

## Rules That Are Easy to Miss

These have needed fixing by hand before. Check each one before calling a page finished.

1. Titles, headings and labels are in Title Case, including table column headers and the row labels in a table's first column. See [Title Case](#title-case).
2. Anything that would have backticks in Markdown goes in `<code>`. See [Inline Code](#inline-code).
3. Every comparison or reference table is `<table class="grid">`, the one with the blue header row and first column. See [Tables](#tables).
4. Every content page has the page bar at the top and the previous and next cards at the bottom. There are no "← Back" links. See [Navigation](#navigation).
5. Look at the page in a browser before reporting it done. See [Checking a Page](#checking-a-page).

## Layout

| Path | Contents |
|---|---|
| `README.md` | Short overview for a human reader. Keep it brief. |
| `docs/index.html` | Home page. One card per section. |
| `docs/site.css` | The only stylesheet, shared by every page. |
| `docs/site.js` | The only script. Adds the TOC button and contents dialog, and closes the page bar menu on an outside click or Escape. |
| `docs/core-concepts/`, `docs/key-technologies/`, `docs/patterns/` | The three sections. Each has an `index.html` with one card per page, and the pages themselves. |
| `docs/<section>/img/` | Diagrams for that section's pages. |

There are three kinds of page:

| Kind | Example | Parts, Top to Bottom |
|---|---|---|
| Home | `docs/index.html` | Header, title, one-line description, a card per section |
| Section | `docs/core-concepts/index.html` | Header, title, one-line description, a card per page |
| Content | `docs/core-concepts/caching.html` | Header, page bar, title, contents box, sections, previous and next cards, `↑ Top` link |

## Starting a New Site

1. Copy `docs/`, `AGENTS.md` and `README.md` into the new repository.
2. Decide the sections and pages first, and agree on them with the user. When the site follows a source document, such as an exam guide, use its own structure and names.
3. Replace the site name, the header links and the sections on every page. Keep the header link names short, so they fit on one line.
4. Build the pages from the example pages, then delete the example content. Keep one example page until the first real page is finished, as a reference for the parts.
5. For a scaffold with no content yet, give every page its full layout, with a `todo` placeholder in each topic.
6. When pages are numbered, put the number in the file name (`1-1-agentic-loops.html`), the title (`Task 1.1: Agentic Loops`), and the page bar menu (`<span>1.1</span>` before the name).
7. Rewrite `README.md` and this file for the new site: the description, the layout table and the examples. Keep the rules.

When the content comes from a long PDF, first convert it to Markdown files split by topic, in the exact wording. They are much cheaper to read in later sessions than the PDF.

## Adding a Page

1. Copy an existing content page, such as `docs/core-concepts/caching.html`. Keep the header, page bar, contents box, previous and next cards, `↑ Top` link and `site.js` script tag.
2. Add a card for it to the section's `index.html`.
3. Add it to the page bar menu on every page in the section, and update the previous and next cards on the pages either side of it.
4. All links are relative and name the file (`../index.html`, not `../`), because the site is opened with `file://`.

## Navigation

There are four parts, and no back links or sidebar. The page bar does the job of a back link without using any width.

| Part | Where | What It Does |
|---|---|---|
| Header | Every page | The site name links to the home page. One link per section, with the current section marked `aria-current="page"`. Scrolls away. |
| Page bar | Content pages | The section name, linked, and a menu of the section's pages. Stays at the top while scrolling. |
| Contents box | Content pages | Links to every heading on the page. `site.js` also puts it behind the floating TOC button. |
| Previous and next cards | The bottom of content pages | The pages before and after this one in the section. |

The page bar goes right after `</header>`, outside `<main>`. List every page in the section, in order, and mark the current one:

```html
<nav class="bar" aria-label="Pages in this section">
  <div class="inner">
    <a href="index.html">Core Concepts</a>
    <span class="sep" aria-hidden="true">/</span>
    <details>
      <summary>CAP Theorem</summary>
      <ul>
        <li><a href="caching.html">Caching</a></li>
        <li><a href="cap-theorem.html" aria-current="page">CAP Theorem</a></li>
        <li><a href="miscellaneous.html">Miscellaneous</a></li>
      </ul>
    </details>
  </div>
</nav>
```

The cards are the last thing inside `<main>`:

```html
<nav class="pager" aria-label="Previous and next">
  <a class="card" href="caching.html"><span class="label">← Previous</span><h3>Caching</h3></a>
  <a class="card next" href="miscellaneous.html"><span class="label">Next →</span><h3>Miscellaneous</h3></a>
</nav>
```

On the first page of a section the left card links to the section's `index.html`, with the label `← Core Concepts` and the title `All Pages`. On the last page the right card does the same, with the label `Core Concepts →`.

## Widths

The widths are set once, at the top of `site.css`, and apply to every page. No page needs a class for them.

| What | Width | Notes |
|---|---|---|
| Text, tables, boxes and cards | 960px | One centred column (`--text`) |
| Paragraphs | 80 characters | Longer lines are hard to read |
| Diagrams | 640px | Centred in a box as wide as the text column |
| Wide diagrams | 1200px | `<figure class="diagram wide">` extends past the text column on both sides (`--wide`) |

## Page Structure

Content pages use these parts, all styled in `site.css`:

| Part | Markup | Use |
|---|---|---|
| Contents box | `<nav class="toc">` | A nested list linking to every `h2` and every topic. Keep it in step with the headings by hand. |
| Section | `<h2 id="...">` | A main section of the page. |
| Topic | `<section class="topic" id="..."><h3>` | One subject inside a section. |
| Summary box | `<dl class="facts">` | The flashcard material. See [Tables](#tables). |
| Table | `<table class="grid">` | Comparisons and reference. See [Tables](#tables). |
| Diagram | `<figure class="diagram"><img>` | One image, with alt text that describes what it shows. Add `wide` for a large one. |
| Key insight | `<p class="insight">💡 ...` | The one idea to take from a section. Use rarely. |
| Steps | `<ol class="steps">` | An ordered procedure. |
| Inline code | `<code>` | See [Inline Code](#inline-code). |
| Code block | `<pre><code>` | A short code example. Use only when prose or a table would be less clear. |
| Placeholder | `<p class="todo">` | A section that is planned but not written. |

Ids are the heading text in lower case with hyphens. They must be unique on the page and match the contents box links.

A topic reads top to bottom as: summary box, diagram, then a short explanation. The summary box comes first because it is what will go on flashcards.

## Tables

There are two styles, for two different jobs. Do not add a third, and do not turn one into the other.

### Summary Box

`<dl class="facts">` describes one thing, in short labelled rows, usually What, When, Pros, Cons. Use other labels (Cause, Harm, Fixes) when those fit better. It has no header row and no blue shading.

### Grid Table

`<table class="grid">` is for everything else: comparing several things, or listing them with their details. The header row and first column are shaded blue.

```html
<table class="grid">
  <tr><th></th><th>Eviction</th><th>Invalidation</th></tr>
  <tr><td>Trigger</td><td>Memory pressure</td><td>A write to the underlying data</td></tr>
  <tr><td>If Wrong</td><td>More misses, slower</td><td>Users see wrong data</td></tr>
</table>
```

- The first column is always the row's label, because it is shaded like a heading. If the data has no natural label, add a column for one.
- Column headers and row labels are in Title Case. The other cells are ordinary sentences or phrases.
- The top-left cell can be empty when the first column needs no name.
- A cell can hold a bullet list.

## Title Case

Use Title Case for every title, heading and label: page titles, `h1` to `h3`, card titles, contents box and page bar links, summary box labels, table column headers, and the row labels in a grid table's first column.

- Capitalise the first and last words and every other word except short ones: a, an, the, and, or, but, as, at, by, for, in, of, on, to, vs, with.
- Capitalise both halves of a hyphenated word: Read-Your-Writes, Half-Open.
- Keep the official spelling of names and code: DynamoDB, `stop_reason`.
- Column headers and summary box labels appear in capitals because of the stylesheet. Still write them in Title Case in the HTML.

| Wrong | Right |
|---|---|
| Knowledge of | Knowledge Of |
| How it works | How It Works |
| Booking a seat | Booking a Seat |

Paragraphs, bullets, card descriptions and ordinary table cells use normal sentence case. So do labels inside diagrams.

## Inline Code

Wrap a term in `<code>` wherever Markdown would use backticks. It gets a shaded, rounded background in light and dark mode. This applies everywhere: paragraphs, bullets, summary boxes and tables.

| Kind | Examples |
|---|---|
| Identifiers and fields | `stop_reason`, `user_id`, `@CachePut` |
| Literal values | `"tool_use"`, `true`, `x = 5`, `429` |
| Commands and flags | `git status`, `--output-format json` |
| Files and paths | `devcontainer.json`, `.claude/rules/` |
| HTTP methods and headers | `GET`, `Cache-Control: max-age=3600` |

- Keep quotes inside the tag when they are part of the value: `<code>"tool_use"</code>`.
- Escape `<`, `>` and `&` inside it: `<code>--resume &lt;name&gt;</code>`.
- Product and technology names are not code: Redis, DynamoDB, Kubernetes.
- Do not style code any other way, such as bold, italics or plain quotes.

## Writing

- Clear and concise.
- Lead with what matters: what it is, when to use it, what it costs.
- Spell out every abbreviation where it is introduced.
- Prefer concrete numbers and examples, and say when a number is a rough order of magnitude.
- Use bold sparingly.
- When text is quoted from a source, such as exam objectives, keep the exact wording and say that it is quoted.

## Diagrams

- Hand-written SVG files in the section's `img/` folder, named after the page and numbered in order: `caching-1.svg`, `caching-2.svg`.
- Start from an existing diagram. Its `<style>` block holds the shared palette (the same colours as `site.css`), a dark-mode variant, and the arrow markers.
- Keep most of them small and simple: a `640` wide view box, a handful of boxes, short upper-case labels in the small monospace style.
- For a large architecture diagram, use a `1200` wide view box and `<figure class="diagram wide">`.

## Styling

- Change `site.css` instead of adding inline styles or per-page stylesheets, and reuse an existing class before adding one.
- The type scale is `h1`, `h2`, `h3`, body text and the small monospace `.label`. Do not add sizes.
- Main section headings have no divider lines; spacing separates them.
- Colours come from the CSS variables at the top of `site.css`, which also define dark mode. Do not hard-code colours in pages.
- Remove a style from `site.css` when nothing uses it any more.

## Checking a Page

Look at each new or changed page in a browser, in light and dark mode, and at a wide (1440px) and a narrow (420px) window. Then check that:

- Everything lines up with the text column, including tables directly under an `h2`.
- Every link works, and the contents box matches the headings.
- The page bar menu lists every page in the section and marks the current one.
- Titles, headings, column headers and row labels are in Title Case.
- No code term is left as plain text.
