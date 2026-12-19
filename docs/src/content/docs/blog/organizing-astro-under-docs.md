---
title: Keeping Your Astro Site Organized Under /docs
date: 2026-12-16
authors:
  - beligh
tags:
  - astro
  - architecture
excerpt: Why keeping the Astro project inside a /docs folder keeps the repository root clean.
---

Placing the Astro application inside a dedicated `docs/` directory keeps the root of the repository minimal and easy to navigate.

## Repository Layout

```text
beligh-tools.github.io/
├── .github/workflows/deploy.yml
├── .gitignore
├── README.md
└── docs/
    ├── astro.config.mjs
    ├── package.json
    └── src/content/docs/
```

## Pointing GitHub Actions to `./docs`

With `withastro/action@v6`, configuring a subdirectory takes just two lines:

```yaml
- uses: withastro/action@v6
  with:
    path: ./docs
```

The built site is still published at the root URL (`https://beligh-tools.github.io/`), while all Node dependencies and Astro configuration stay neatly isolated inside `docs/`.
