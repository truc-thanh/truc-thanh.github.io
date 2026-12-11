# Documentation

Astro 7 static portfolio site. No integrations, no client-side framework, no test
or lint tooling. `astro.config.mjs` is empty on purpose: the site is a GitHub
Pages **user** site (`truc-thanh.github.io`), served at `/`, so it needs no `base`.

- [CONTENT.md](./CONTENT.md) — how markdown becomes a page: collections, entry ids, rendering
- [CMS.md](./CMS.md) — Pages CMS config and the rule that every content field lives in two files
- [COMMANDS.md](./COMMANDS.md) — dev/build/preview, the Windows npm quirk, generated types
- [DEPLOY.md](./DEPLOY.md) — the GitHub Pages workflow

The list of routes and files the site links to but does not have yet is kept in
[../AGENTS.md](../AGENTS.md), and only there, so that it cannot go stale twice.

## How a page is assembled

```text
src/pages/index.astro ─┐
src/pages/about.astro ─┴─> src/layouts/BaseLayout.astro
                             ├── imports src/styles/global.css  (its only importer)
                             ├── <Header />  src/components/Header.astro
                             ├── <slot />    the page's own markup
                             └── <Footer />  src/components/Footer.astro
```

Copy never lives in `src/pages/*.astro`. Those files are thin templates that read
markdown out of `src/content/` — see [CONTENT.md](./CONTENT.md).

## Who owns the CSS

- Shared classes (`.site-header`, `.navigation`, `.eyebrow`, `.primary-button`,
  `.secondary-button`, `.section-heading`, `.project-grid`, `.project-card`,
  `.markdown-content`, `.site-footer`, `.footer-nav`) exist **only** in
  `src/styles/global.css`.
- `Header.astro`, `Footer.astro` and `ProjectCard.astro` contain no `<style>`
  block: restyling them means editing global.css, and their class names are a
  contract between files that are never imported into one another.
- Page-specific rules are inlined in a scoped `<style>` block, as in
  `src/pages/about.astro`. Scoped blocks reference tokens — they must not
  redeclare a shared class the way `about.astro` once redeclared
  `.primary-button`.
- Everything stylable is a token in `:root`: colours (`--accent`, `--muted`,
  `--surface`, `--ink`, `--line`), the type scale (`--text-xs` … `--text-display`),
  spacing (`--space-2xs` … `--space-2xl`) and radii. Changing a value there
  changes every page; there are no hardcoded hex values left in templates.
- Fonts are self-hosted: `@font-face` at the top of `global.css` points at
  `public/fonts/*.woff2` (Inter variable, IBM Plex Mono 400/500), with their
  SIL OFL licences committed alongside. No third-party font requests.
- Metadata (`.eyebrow`, `.project-meta`, `.tag`, `.view-all-link`, the footer)
  renders in `var(--font-mono)` with `tabular-nums` on dates.
