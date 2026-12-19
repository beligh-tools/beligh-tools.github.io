---
title: Getting Started
description: Run beligh-tools.github.io locally and add Markdown pages.
---

This site is built with [Astro Starlight](https://starlight.astro.build/) using Markdown (`.md`) files inside the `docs/` directory.

## Local Development

```bash
cd docs
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

## Adding a Page

Create a `.md` file in `docs/src/content/docs/`:

```markdown
---
title: My Page
description: Optional page description.
---

Write your Markdown content here.
```

Then add its slug to `sidebar` in `docs/astro.config.mjs`.

## Commands

Run these inside `docs/`:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local dev server |
| `npm run build` | Build the static site to `docs/dist/` |
| `npm run preview` | Preview the production build locally |
