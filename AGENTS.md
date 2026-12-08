# AGENTS.md

Static Astro 7 portfolio (no framework integrations, `astro.config.mjs` is empty by design) deployed to GitHub Pages as a user site, so it is served at the root path — do not add a `base`.

## Commands

- Start the dev server in background mode: `astro dev --background`. Manage it with `astro dev status`, `astro dev logs`, `astro dev stop` (`astro preview --background` works the same way).
- `npm run build` is the verification step. There is no lint, formatter, typecheck or test setup in this repo, and CI only builds and deploys.
- On this machine PowerShell blocks `npm.ps1`; invoke `npm.cmd` / `npx.cmd`.
- Node `>=22.23.4` is required (`package.json` engines).

## Content-first architecture

`src/pages/*.astro` are thin templates: all copy comes from markdown in `src/content/pages/`, loaded with `getEntry('homepage', 'homepage')` / `getEntry('about', 'about')`. With the `glob` loaders in `src/content.config.ts`, the entry id is the filename without extension, so `featuredProjects: [supply-chain-analysis]` in `homepage.md` refers to `src/content/projects/supply-chain-analysis.md`.

Content fields have two sources of truth that must be updated together:

- `src/content.config.ts` — zod schemas that make fields available/typed in templates
- `.pages.yml` — Pages CMS config that makes fields editable in the CMS UI

Media uploaded by the CMS lands in `public/uploads` and is referenced as plain URL strings in frontmatter (`profileImage: /uploads/profile.png`). These are static files, not Astro assets: no optimization and no import-based rewriting, so renaming or removing a file requires editing frontmatter.

## Styles

Shared classes (`.eyebrow`, `.primary-button`, `.project-card`, `.project-grid`, header/nav) live in `src/styles/global.css`, imported once by `src/layouts/BaseLayout.astro`. Components such as `ProjectCard.astro` and `Header.astro` have no scoped styles and rely on those global class names; page-specific styling may be inlined in a scoped `<style>` block (see `src/pages/about.astro`).

## Known gaps (expected state, not bugs to hide)

`astro build` currently emits exactly 2 pages (`/`, `/about/`), but the nav and links already point at routes that do not exist yet: `/projects/`, `/contact/` and `/projects/<slug>/` detail pages. The resume button points at `/May Nguyen.pdf`, while the uploaded file sits at `public/uploads/May Nguyen.pdf`. Implement the missing page when asked, don't remove the link.

## Docs

Repo docs live in `docs/`. Read the matching file before working in that area:

- `docs/README.md` — orientation: how a page is assembled, who owns which CSS
- `docs/CONTENT.md` — before editing content markdown, entry ids or collections
- `docs/CMS.md` — before changing `.pages.yml`, content schemas or `public/uploads`
- `docs/COMMANDS.md` — before running tooling or touching TypeScript config
- `docs/DEPLOY.md` — before touching `.github/workflows/` or `astro.config.mjs`

External Astro docs: https://docs.astro.build (guides for routing, content collections, styling).
