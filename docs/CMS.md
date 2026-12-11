# Pages CMS and the two-file rule

`.pages.yml` in the repo root configures the CMS editor. Astro never reads it at
build time — it only decides what a person can edit in the browser.

## Shape of `.pages.yml`

- `media.input: public/uploads`, `media.output: /uploads` — uploaded files are
  committed under `public/uploads/` and referenced in markdown as `/uploads/<file>`.
  Nothing else in `public/` belongs to the CMS — `public/fonts/` is committed by
  hand and must not be edited from the CMS UI.
- `type: file` entries (`site`, `homepage`, `about`, `projectsPage`,
  `contactPage`) target one specific markdown file.
- `type: collection` (`projects`) targets a folder, names new files
  `filename: "{primary}.md"`, and lists entries by `title` / `date` / `tags`.

## The rule: a content field lives in two files

| file | what it controls |
| --- | --- |
| `src/content.config.ts` (zod) | whether the entry validates, and whether the template can read the field as `entry.data.<name>` |
| `.pages.yml` (`fields`) | whether the field appears in the CMS editor at all |

A field declared in only one of them half-works: an editor cannot set it, or a
template cannot use it. When you add or rename a field, update **both** files plus
the markdown that already carries it. The reverse is silent: drop a field from the
schema and leave the key in the frontmatter, and the entry still syncs — the key is
stripped, `[content]` logs nothing, and the build passes.

Inconsistencies that already exist — expect them, they are not caused by your change:

- the `about` schema has an optional `profileImage` that the CMS never exposes;
- `.pages.yml` describes `about.body` and `projects.body` as rich-text, but no
  schema declares a `body` key — body text is the markdown below the frontmatter
  and is never part of `entry.data` (it comes from `render(entry)`);
- `.pages.yml` types `homepage.profileImage` as `image`, while the schema stores a
  plain `string`.

## Filenames are ids

Because the loader is a glob, whatever filename the CMS writes becomes the entry id
that `featuredProjects` must reference. Existing project files use hand-written
slugs (`supply-chain-analysis.md`) while `.pages.yml` names new ones after the
primary field, so after creating a project in the CMS, check the filename it wrote
before wiring it into `homepage.featuredProjects`. The exact naming the CMS applies
is inferred from `.pages.yml` and has not been confirmed against a running CMS here.

## Uploads

Images are ordinary files in `public/`, referenced by URL string in frontmatter
(`profileImage: /uploads/profile.png`). Consequences:

- Astro does not optimise, resize or dimension them, and rewrites nothing — the
  current `profile.png` is about 0.5 MB and ships as-is.
- `astro build` never checks that a referenced file exists — a wrong `/uploads/...`
  string builds clean and renders a broken image in the page.
- Renaming or deleting a file in `public/uploads/` needs a matching frontmatter edit.
- The CMS keeps the original filename, spaces and all (`public/uploads/May Nguyen.pdf`).
  Since links are plain strings, one of those needs the `/uploads/` prefix plus `%20`
  for the space — or rename the file after upload, which is the easier fix.

## Adding a page or collection

1. Add the markdown under `src/content/pages/` (or a new folder).
2. Declare a collection and schema in `src/content.config.ts`.
3. Add a matching entry to `.pages.yml` so the CMS can edit it.
4. Add a template in `src/pages/` — content is not routed automatically.
