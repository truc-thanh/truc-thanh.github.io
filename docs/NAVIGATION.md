# Navigation

* Human-written docs to internalise the different navigation sites.

## Verify against what was generated

* `npm.cmd run build`, then read `dist/`: `dist/index.html`, `dist/about/index.html`, `dist/projects/index.html`, `dist/projects/<slug>/index.html`, `dist/contact/index.html`.
* That output is the whole site: five pages, no `<script>` tags. If a claim below does not match those files, the claim is stale, not the build.

## Sites

* `/`: the homepage

    * `src/pages/index.astro`
        * the `---` block at the top runs once at build time. Nothing here runs in the browser: the site ships no JavaScript at all.
        * featured projects print in the order the CMS lists them. No sorting on this page; the only date sort is in `src/pages/projects/index.astro`.

    * `src/content/pages/homepage.md`: user needs to fill in the following in the CMS.
        * headline: this is the line under the name. Focuses on the role that the user wants.
        * introduction: a short introductory text.
        * profile image: the image can be updated.
        * featured projects: pick which projects show here. The CMS stores each one's file name (entry id), not its title — see the note under individual projects.

    * also uses the `Header.astro` and `Footer.astro`

* `/about`: the about page

    * `src/pages/about.astro`
        * renders the about.md page

    * `src/content/pages/about.md`: user can edit the following in the CMS.
        * title: the big bold words directly under the "Get to know me"
        * headline: the words directly under the title.
        * content: the content of the about page.

* `/projects`: the projects index page

    * lists all the projects

    * `src/pages/projects/index.astro`
        * sort based on the date

    * `src/content/pages/projects.md`: user can edit the following in the CMS.
        * title: the title under the "My work"
        * headline: the description right under the title.

    * individual project

        * the file name without `.md` is the entry id, the `featuredProjects` reference and the URL slug at once. When the CMS creates a project it names the file after the title (`{primary}.md`, slugified); later title edits do not rename the file, so the URL is fixed at creation and can drift from the title. Renaming a file by hand means re-checking featuredProjects in homepage.md.

        * `src/content/projects/*.md`: each project contains the following

            * title
            * description
            * date
            * tags
            * content
        
        * the astro page is defined in `src/pages/projects/[slug].astro`

        * links: label + URL pairs; become the "Deliverables" buttons on the project page

* `/contact`: the contact page

    * `src/pages/contact.astro`
        * the build-time frontmatter and the HTML
    
    * `src/content/pages/contact.md`: user can edit the following in the CMS.
        * title
        * headline
        * the content of the contact

    * the rest of the details (like email, social media, availability, location) can be edited in the `src/content/pages/site.md`

## Shared to every page

* `src/layouts/BaseLayout.astro` — wraps all five pages; renders `<Header />` and `<Footer />`, imports `src/styles/global.css` (its only importer), and sets `<title>` and `<meta description>`, falling back to `site.defaultDescription`.

* `src/lib/site.ts` → `getSite()` — how `site.md` reaches the header, footer, tab titles and the contact panel. Nothing hardcodes those.

## Components

* Header - `Header.astro`
    * source: `src/components/Header.astro`
    * contains the following links:
        * home: `/`
        * projects: `/projects`
        * about: `/about`
        * contact: `/contact`
    * the name, or the webiste logo, can be renamed via `src/content/pages/site.md`
    * resume URL is a URL that can be renamed via `src/content/pages/site.md`

* Footer - `Footer.astro`
    * source: `src/components/Footer.astro`
    * similar to header, it contains the links: `/projects`, `/about`, `/contact`, `/uploads/[resume].pdf`
    * the string "© [year] [name]": name can be renamed via `src/content/pages/site.md`

* Project Card - `ProjectCard.astro`
    * source: `/src/components/ProjectCard.astro`
    * shown in homepage and projects page.

## Creating a New Project

* the slug is made twice, by two different pieces of software with two different rules. The CMS names the file, Astro derives the entry id from that filename, and the id becomes the URL.

1. Pages CMS names the file (at creation only)

    * `.pages.yml:124` sets filename: `"{primary}.md"` for the projects collection.
    * `{primary}` resolves to `view.primary` if declared — your view: block (`.pages.yml:125-126`) only lists `fields`, so it falls back to `title`.
    * The value is **slugified by the CMS: lowercased, spaces to dashes, punctuation collapsed**. A title like News / Updates contributes one segment, news-updates.
    * The template runs only when an entry is created. `filename.field` defaults to false, so there's no filename input in the editor at all. **Editing the title later does not rename the file** — renaming is a deliberate operation (the entry's Rename action), or `filename: {template: "{primary}.md", field: create}` would at least let her set it once at creation.
    * If the target name already exists at creation, Pages CMS appends a numeric suffix rather than overwriting.
    * Renaming or deleting a file does not update anything that references it — that's your featuredProjects list.

2. Astro derives the id from whatever filename exists

    * `src/content.config.ts:82-85: glob({ pattern: '*.md', base: './src/content/projects' })`.
    * `node_modules/astro/dist/content/loaders/glob.js:19-39` → `dist/content/utils.js:210-220`: the id is the path relative to base, extension dropped, each path segment run through github-slugger, and a trailing /index trimmed.
    * github-slugger is not the CMS's slugifier, and the two stack. It lowercases and replaces spaces with - and drops most punctuation, **but it preserves non-ASCII letters** — a title with é or – yields a filename with é, hence a percent-encoded URL. So never assume the filename the CMS wrote, or the id Astro derived from it: look at both.
    * Escape hatch: `generateIdDefault` checks `data.slug` first (`glob.js:20-22`), and it reads the raw frontmatter before zod runs. A slug: key in a project file would set the id even though the schema at content.config.ts:86-99 doesn't declare it and would then strip it from entry.data.
    * That id is the whole identity chain: [slug].astro:10 (params: { slug: project.id }), the URL /projects/<id>/, the link in ProjectCard.astro:35, and the string homepage.md's featuredProjects must match via index.astro:18.