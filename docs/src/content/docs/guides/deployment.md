---
title: Deployment
description: How to activate GitHub Pages and deploy beligh-tools.github.io with GitHub Actions.
---

This site deploys automatically to `https://beligh-tools.github.io` using **GitHub Pages** and **GitHub Actions**.

## 1. Activate GitHub Pages

Before the workflow can publish your site, enable GitHub Pages with **GitHub Actions** as the build source:

1. Open your repository on GitHub (`beligh-tools/beligh-tools.github.io`).
2. Go to **Settings** → **Pages** (in the left sidebar under **Code and automation**).
3. Under **Build and deployment** → **Source**, select **GitHub Actions** (not *Deploy from a branch*).
4. Make sure **Enforce HTTPS** is checked once the site is published.

:::tip[Verify Actions Permissions]
Go to **Settings** → **Actions** → **General** and verify that GitHub Actions are allowed to run in the repository. The workflow file itself declares the exact `permissions` it needs (`contents: read`, `pages: write`, `id-token: write`).
:::

## 2. Configure Astro `site`

Because this is a user/organization root repository (`<org>.github.io`), `docs/astro.config.mjs` sets `site` without a `base` path:

```js
// docs/astro.config.mjs
export default defineConfig({
	site: 'https://beligh-tools.github.io',
	// ...
});
```

## 3. GitHub Actions Workflow

The workflow lives at `.github/workflows/deploy.yml` in the repository root:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout your repository using git
        uses: actions/checkout@v7

      - name: Install, build, and upload your site
        uses: withastro/action@v6
        with:
          path: ./docs

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    needs: build
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v5
```

### How Each Section Works

| Section | Purpose |
| :--- | :--- |
| `on.push.branches: [ main ]` | Automatically builds and deploys on every push to `main`. |
| `on.workflow_dispatch` | Adds a **Run workflow** button in the GitHub Actions UI for manual deploys. |
| `permissions` | Grants read access to repo code (`contents: read`) and OIDC permission to publish GitHub Pages (`pages: write`, `id-token: write`). |
| `concurrency` | Ensures only one Pages deployment runs at a time without cancelling an in-progress deploy. |
| `build` job | Uses `actions/checkout@v7` and `withastro/action@v6` (`path: ./docs`) to auto-detect `package-lock.json`, install dependencies, run `astro build`, and upload `docs/dist/` as a Pages artifact. |
| `deploy` job | Waits for `build` (`needs: build`), targets the `github-pages` environment, and publishes the artifact via `actions/deploy-pages@v5`. |

## 4. Deploy & Verify

### Automatic Deployment

Commit and push your changes to `main`:

```bash
git add .
git commit -m "docs: update site"
git push origin main
```

### Manual Deployment

1. Open the repository on GitHub and click the **Actions** tab.
2. Select **Deploy to GitHub Pages** in the left sidebar.
3. Click **Run workflow**, choose `main`, and confirm.

Once the **build** and **deploy** jobs turn green, the live URL (`https://beligh-tools.github.io/`) appears directly inside the **deploy** job summary.

## Troubleshooting

- **Deployment fails with 404 or "Get Pages site failed"** — Check **Settings → Pages** and confirm **Source** is set to **GitHub Actions**.
- **Environment protection error on `github-pages`** — Open **Settings → Environments → github-pages** and confirm `main` is allowed under **Deployment branches and tags**.
- **Build fails in CI but works locally** — Run `cd docs && npm ci && npm run build` locally to confirm `docs/package-lock.json` is up to date.
