# Deploy

`.github/workflows/ci.yml` is the entire deploy path: GitHub Pages, no container,
no environment-specific configuration. It is the only workflow in the repo.

1. `actions/checkout@v7`
2. `withastro/action@v6` — installs dependencies, builds the site, uploads `dist/`
3. `actions/deploy-pages@v5` — publishes that uploaded artefact

Things that matter when editing this file:

- Triggers are push to `main` **or** `master`, plus `workflow_dispatch`. Only `main`
  exists today, so the `master` trigger is inert. Either way, a push to `main` is a
  production deploy.
- Permissions are `contents: read`, `pages: write`, `id-token: write`. Nothing in
  the repo reads `import.meta.env` or a `.env` file, and the workflow defines no
  secrets or variables — there is nothing to configure per environment.
- CI runs no test, lint or typecheck step. It fails only when the Astro build fails.
- Nothing publishes to a `gh-pages` branch; Pages serves the uploaded `dist/`.
- The repository is a user site, so the built site is served at `/`. Keep `base`
  and `site` out of `astro.config.mjs` unless the hosting model changes.
