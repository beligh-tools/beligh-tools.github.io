# AGENTS.md

Instructions for AI coding agents working in `beligh-tools.github.io`.

## Project Overview

This repository hosts the `https://beligh-tools.github.io` GitHub Pages site built with **Astro Starlight** (`docs/`), **Markdown** content, **`starlight-blog`**, **`starlight-llms-txt`**, and automatic **GitHub Actions** deployment.

## Repository Layout

- `.github/workflows/deploy.yml` — GitHub Actions workflow (`withastro/action@v6` with `path: ./docs` + `actions/deploy-pages@v5`).
- `docs/` — Astro Starlight application root:
  - `docs/astro.config.mjs` — Astro & Starlight config (`site`, `plugins`, `sidebar`).
  - `docs/src/content.config.ts` — Content collection config (`docsLoader`, `docsSchema`, `blogSchema`).
  - `docs/src/content/docs/` — Markdown/MDX documentation pages.
  - `docs/src/content/docs/blog/` — Markdown blog articles.
  - `docs/src/pages/webmcp-index.json.ts` — Static JSON index powering WebMCP tools.
  - `docs/public/webmcp.js` — Client-side WebMCP (`document.modelContext` / `navigator.modelContext`) tool registration.
  - `docs/public/robots.txt` — Crawler rules and sitemap reference.
  - `docs/dist/` — Generated static build output (git-ignored).

## Generated Endpoints

Building `docs/` automatically generates:

- `/sitemap-index.xml` and `/sitemap-0.xml` (via `@astrojs/sitemap`, bundled with Starlight)
- `/llms.txt`, `/llms-full.txt`, and `/llms-small.txt` (via `starlight-llms-txt`)
- `/webmcp-index.json` and `/webmcp.js` (WebMCP browser agent tools)
- `/blog/rss.xml` (via `starlight-blog`)
- `/pagefind/` (full-text search index via Pagefind)

## Development Commands

Run all npm/Astro commands from inside `docs/`:

```bash
cd docs
npm install
npm run dev      # or: npx astro dev --background
npm run build    # verify static build, sitemap, llms.txt, and search index
npm run preview
```

When starting the dev server in background mode, manage it with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Authoring Rules

- Keep the site focused on `beligh-tools.github.io` (do not add unrelated sub-project docs unless requested).
- Add documentation pages as `.md` files under `docs/src/content/docs/` and register new guide/top-level slugs in `docs/astro.config.mjs`.
- Add blog posts as `.md` files under `docs/src/content/docs/blog/` with `title`, `date`, `authors`, `tags`, and `excerpt` frontmatter.
- Always run `cd docs && npm run build` after changes to verify zero build, schema, or plugin errors.

## Astro Documentation

Full documentation: https://docs.astro.build

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Starlight documentation](https://starlight.astro.build/)
