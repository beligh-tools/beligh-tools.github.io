---
title: Zero-Backend Full-Text Search with Pagefind
date: 2026-12-15
authors:
  - beligh
tags:
  - search
  - starlight
  - performance
excerpt: How Starlight uses Pagefind at build time to deliver instant client-side search on GitHub Pages.
---

Static sites hosted on GitHub Pages do not have a server-side search engine—yet Starlight still gives readers fast, instant full-text search.

## How Pagefind Works

When you run `npm run build`, Starlight automatically runs **Pagefind** over the generated HTML files in `docs/dist/`:

1. Pagefind indexes headings, body text, and metadata from every page and blog post.
2. It writes a compact, chunked static index to `docs/dist/pagefind/`.
3. In the browser, pressing `/` or `Cmd+K` loads only the tiny index chunks needed for the query.

## Why It Fits GitHub Pages

- **No external services or API keys** required.
- **Works offline and on static CDNs** like GitHub Pages.
- **Always in sync** with every commit deployed by GitHub Actions.
