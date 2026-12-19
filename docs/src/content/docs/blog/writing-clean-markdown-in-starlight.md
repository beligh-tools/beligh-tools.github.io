---
title: Writing Clean Markdown in Starlight
date: 2026-12-17
authors:
  - beligh
tags:
  - markdown
  - starlight
excerpt: Practical tips for structuring Markdown pages and blog posts with headings, code blocks, and callouts.
---

Starlight supports standard GitHub Flavored Markdown out of the box, along with helpful extras for technical writing.

## Useful Markdown Features

### Callouts (Asides)

Highlight key information using triple-colon syntax:

```markdown
:::tip[Keep it concise]
Short sections with clear headings automatically build a helpful Table of Contents.
:::
```

### Syntax-Highlighted Code Blocks

Fenced code blocks automatically receive syntax highlighting and a copy button:

```bash
cd docs
npm run dev
```

### Frontmatter Metadata

Every blog post starts with YAML frontmatter for its `title`, `date`, `authors`, `tags`, and `excerpt`, keeping content clean and consistent across the site.
