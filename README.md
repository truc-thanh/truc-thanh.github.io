# truc-thanh.github.io

My personal website using [Astro](https://astro.build), deployed to GitHub Pages. Follow me [here](truc-thanh.github.io).

## 🚀 Project structure

```text
/
├── docs/                  # working docs, start at docs/README.md
├── public/
│   ├── uploads/           # images uploaded through the CMS
│   └── favicon.*
├── src
│   ├── components/        # Header, Footer, ProjectCard
│   ├── content/
│   │   ├── pages/         # homepage.md, about.md
│   │   └── projects/      # one markdown file per project
│   ├── content.config.ts  # content schemas
│   ├── layouts/BaseLayout.astro
│   ├── pages/             # one template per route
│   └── styles/global.css
├── .pages.yml             # CMS editor config
└── astro.config.mjs       # empty by design
```

## 📚 Documentation

Working notes for humans and AI agents live in [docs/README.md](./docs/README.md):
how content reaches a template, the Pages CMS rules, local commands, and the
deploy flow. Agent-specific guidance is in [AGENTS.md](./AGENTS.md).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

The dev server is normally started in background mode (`astro dev --background`);
see [docs/COMMANDS.md](./docs/COMMANDS.md) for the caveats.
