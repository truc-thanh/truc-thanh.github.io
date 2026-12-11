# Content

All copy lives as markdown under `src/content/`, loaded through the collections in
`src/content.config.ts` and read from the page templates.

## The six collections

| collection | files | read by |
| --- | --- | --- |
| `site` | `src/content/pages/site.md` | `Header.astro`, `Footer.astro`, `BaseLayout.astro` and every page title, via `getSite()` in `src/lib/site.ts`; also `/contact/` |
| `homepage` | `src/content/pages/homepage.md` | `src/pages/index.astro` |
| `about` | `src/content/pages/about.md` | `src/pages/about.astro` |
| `projectsPage` | `src/content/pages/projects.md` | `src/pages/projects/index.astro` |
| `contactPage` | `src/content/pages/contact.md` | `src/pages/contact.astro` |
| `projects` | `src/content/projects/*.md` | `src/pages/index.astro` (featured cards), `src/pages/projects/` (full list + detail pages) |

`site` is the identity singleton — `name`, `email`, `links`, `resumeUrl`,
`location`, `availability`, `defaultDescription`. It is the only place any of
those appear: logo, hero greeting, footer, resume links, page-title suffixes and
the `/contact/` details panel all read it. Adding a contact channel means one
field in `site.md` plus one row in the panel — never a second `email` key in a
page file.

Every other page collection is the same shape — `title`, `headline`, body —
including `contactPage`, which owns no contact data of its own.

Each uses the `glob` loader with an explicit `base`, so the **entry id is the
filename without its extension** — not the `title` in the frontmatter.

That is the load-bearing rule of this repo:

- `getEntry('homepage', 'homepage')` works because the file is `homepage.md`.
- `featuredProjects: [supply-chain-analysis]` in `homepage.md` is a list of project
  **ids**. `index.astro` resolves it with `projects.find((p) => p.id === id)` and
  then `.filter((p) => p !== undefined)`, so renaming
  `supply-chain-analysis.md` does not fail the build — it silently un-features
  that project.
- `ProjectCard.astro` builds the project URL from that same id (`/projects/${slug}/`).

## Patterns in use

- Singleton pages: `await getEntry('about', 'about')` followed by an explicit
  `throw` when the entry is missing — the templates assume the content file exists.
- Lists: `await getCollection('projects')`.
- Markdown body: `const { Content } = await render(entry)`, then `<Content />`.
- Frontmatter is only reachable through `entry.data.*`, so a field that is not in
  the zod schema is invisible to the template no matter what the markdown says.

## Notes inside content bodies

Everything below the frontmatter is rendered into the published page, HTML comments
included. Keep review notes in the commit or pull request instead: an editorial
comment that used to sit in `about.md` shipped into `dist/about/index.html` and was
readable in View Source. It has been removed.

The live equivalent is `src/content/projects/supply-chain-analysis.md`, whose body
is still section scaffolding ("Describe the problem this project addresses",
"Present the key findings and insights"). Those prompts render as real paragraphs on
`/projects/supply-chain-analysis/` until she writes the content.

## Adding a project

1. Add `src/content/projects/<slug>.md` with `title`, `description` and `date`
   (plus optional `tags` and `links` of `{label, url}`).
2. Nothing to register — the `*.md` glob picks it up, and it appears on
   `/projects/`, sorted newest first by `date`.
3. To feature it, add `<slug>` to `featuredProjects` in `src/content/pages/homepage.md`.
4. The card links to `/projects/<slug>/`, rendered by `src/pages/projects/[slug].astro`.

## Adding a field, page or collection

A content field has to be declared in two places (`src/content.config.ts` **and**
`.pages.yml`), and content is never routed automatically — both are covered by the
checklist in [CMS.md](./CMS.md).

## Verifying content changes

`npm.cmd run build` is the check. Content problems are reported by the `[content]`
lines during `Syncing content`, and the build finishes by listing every route it
emitted — compare that list with what you expect, because nothing in the repo
asserts it.
