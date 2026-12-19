---
title: Deploying Astro to GitHub Pages with GitHub Actions
date: 2026-12-18
authors:
  - beligh
tags:
  - github-pages
  - github-actions
  - ci-cd
excerpt: How our GitHub Actions workflow builds and deploys beligh-tools.github.io on every push to main.
---

Deploying a static Astro site to GitHub Pages no longer requires pushing compiled files to a `gh-pages` branch.

With GitHub Pages set to **GitHub Actions** as the source, the entire build-and-deploy pipeline runs cleanly in CI:

1. `actions/checkout@v7` checks out the repository.
2. `withastro/action@v6` installs dependencies from `docs/package-lock.json`, runs `astro build`, and uploads `docs/dist/` as a Pages artifact.
3. `actions/deploy-pages@v5` publishes that artifact to `https://beligh-tools.github.io/`.

## Benefits of Artifact-Based Pages Deploys

- No generated `dist/` files committed to git history.
- Built-in concurrency protection so deployments never collide.
- One-click manual deploys via `workflow_dispatch`.

See the full step-by-step setup in the [Deployment guide](/guides/deployment/).
