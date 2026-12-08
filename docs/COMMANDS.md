# Commands

Everything runs from the repo root. There is no test, lint or format step in this
repo — `npm run build` is the verification.

| task | command |
| --- | --- |
| dev server | `astro dev --background` |
| inspect / stop it | `astro dev status`, `astro dev logs`, `astro dev stop` |
| production build | `npm.cmd run build` → `dist/` |
| preview the build | `astro preview --background` (same `status`/`logs`/`stop` subcommands) |
| one-off install | `npm.cmd install` |

- Always start the dev server with `--background`, then control it with the
  subcommands. `--background` and `--ignore-lock` cannot be combined.
- A server started **without** `--background` is not tracked, so `status`, `logs`
  and `stop` cannot reach it.
- On this machine PowerShell refuses `npm.ps1` (execution policy), so plain
  `npm ...` fails before Astro starts. Call `npm.cmd` / `npx.cmd`.
- Node `>=22.23.4` is required (`package.json` engines).
- Astro is the only dependency. `npx.cmd astro add <integration>` rewrites both
  `astro.config.mjs` and `package.json`, so adding one is a deliberate change.

## Types

`tsconfig.json` extends `astro/tsconfigs/strict` and includes `.astro/types.d.ts`.
That file is generated and git-ignored (`.astro/`), so a fresh checkout has no
types for `astro:content` until `astro dev` or `astro build` has run once.

`astro check` is not available out of the box: `@astrojs/check` is not a
dependency and would be fetched on demand. For a quick signal, prefer a build.
