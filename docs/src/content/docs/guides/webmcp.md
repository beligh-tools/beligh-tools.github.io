---
title: WebMCP Support
description: Built-in W3C WebMCP browser tools exposed on beligh-tools.github.io for AI agents.
---

**beligh-tools.github.io** includes built-in **WebMCP (Web Model Context Protocol)** support so WebMCP-capable browsers and AI agents can discover and invoke structured site tools directly in the page context.

## How It Works

1. On every page load, `/webmcp.js` checks for `document.modelContext` (with a fallback to `navigator.modelContext`).
2. In browsers that support WebMCP, it registers read-only and navigation tools backed by the static JSON index generated at `/webmcp-index.json`.
3. In browsers without WebMCP, the script safely exits with zero runtime impact.

## Registered Tools

| Tool Name | Mode | Description |
| :--- | :--- | :--- |
| `search_site` | Read-only | Search docs and blog articles by `query`, optional `type` (`doc`/`blog`), `tag`, and `limit`. |
| `list_pages` | Read-only | List all documentation pages and blog posts (optionally filtered by `type` or `tag`). |
| `get_page_content` | Read-only | Retrieve the full Markdown body and metadata for a given `path` or the current page. |
| `get_llms_txt` | Read-only | Fetch `/llms.txt` or `/llms-full.txt` (`full: true`) for full site context. |
| `navigate_to_page` | Action | Navigate the browser to a validated same-origin path (e.g. `/blog/`). |

## Source Files

- `docs/public/webmcp.js` — Registers tools via `document.modelContext.registerTool(...)` with `AbortController` cleanup on `pagehide`.
- `docs/src/pages/webmcp-index.json.ts` — Generates the static `/webmcp-index.json` endpoint from all Starlight docs and blog posts at build time.
- `docs/astro.config.mjs` — Injects `<script type="module" src="/webmcp.js">` into every page head.
