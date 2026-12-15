# Project Wiki

Wiki of previous student projects, built with Vue 3 + TypeScript + Vite and deployed to GitHub Pages on every push to `main`.

## Develop

```bash
npm ci
npm run dev      # local dev server
npm run build    # type-check + production build into dist/
```

## Adding a project

Students: see [CONTRIBUTING.md](CONTRIBUTING.md) (fork, copy `src/projects/_template`, open a pull request).

A project is a folder `src/projects/project-documentation-<name>/` with `about.json`, `images/` and `readme/`.
Projects are discovered automatically. Images are copied from `src/projects/<name>/images` to `public/projects/<name>/images` at build time (no symlinks needed).
