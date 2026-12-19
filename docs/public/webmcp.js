// WebMCP (W3C Web Model Context Protocol) tool registration for beligh-tools.github.io
// Supports document.modelContext (current spec) with fallback to navigator.modelContext.

const modelContext =
	(typeof document !== 'undefined' && document.modelContext) ||
	(typeof navigator !== 'undefined' && navigator.modelContext) ||
	null;

if (modelContext && typeof modelContext.registerTool === 'function') {
	const controller = new AbortController();
	let cachedIndex = null;

	async function loadIndex() {
		if (cachedIndex) return cachedIndex;
		const res = await fetch('/webmcp-index.json');
		if (!res.ok) {
			throw new Error(`Failed to fetch site index (${res.status})`);
		}
		cachedIndex = await res.json();
		return cachedIndex;
	}

	function textResult(data) {
		return {
			content: [
				{
					type: 'text',
					text: typeof data === 'string' ? data : JSON.stringify(data, null, 2),
				},
			],
		};
	}

	async function registerSafe(tool) {
		try {
			await modelContext.registerTool(tool, { signal: controller.signal });
		} catch (err) {
			// Fallback for implementations that do not accept an options object
			if (err instanceof TypeError) {
				await modelContext.registerTool(tool);
			} else {
				console.warn(`[WebMCP] Failed to register tool "${tool.name}":`, err);
			}
		}
	}

	const tools = [
		{
			name: 'search_site',
			title: 'Search beligh-tools',
			description:
				'Search all documentation guides and blog articles on beligh-tools.github.io by keyword, optional content type ("doc" or "blog"), or tag.',
			annotations: { readOnlyHint: true },
			inputSchema: {
				type: 'object',
				properties: {
					query: {
						type: 'string',
						description: 'Search keywords to match against page titles, descriptions, tags, and content.',
					},
					type: {
						type: 'string',
						enum: ['all', 'doc', 'blog'],
						description: 'Filter results by content type (defaults to "all").',
					},
					tag: {
						type: 'string',
						description: 'Optional blog tag to filter by.',
					},
					limit: {
						type: 'integer',
						minimum: 1,
						maximum: 20,
						description: 'Maximum number of results to return (default 5).',
					},
				},
				required: ['query'],
			},
			async execute({ query, type = 'all', tag, limit = 5 }) {
				const index = await loadIndex();
				const terms = String(query ?? '')
					.toLowerCase()
					.split(/\s+/)
					.filter(Boolean);

				const normalizedTag = tag ? String(tag).toLowerCase() : null;

				const scored = index.pages
					.filter((page) => {
						if (type !== 'all' && page.type !== type) return false;
						if (normalizedTag && !page.tags.some((t) => t.toLowerCase() === normalizedTag)) {
							return false;
						}
						return true;
					})
					.map((page) => {
						const title = page.title.toLowerCase();
						const desc = page.description.toLowerCase();
						const tags = page.tags.join(' ').toLowerCase();
						const body = page.content.toLowerCase();

						let score = 0;
						for (const term of terms) {
							if (title.includes(term)) score += 5;
							if (tags.includes(term)) score += 4;
							if (desc.includes(term)) score += 3;
							if (body.includes(term)) score += 1;
						}
						return { page, score };
					})
					.filter((item) => item.score > 0)
					.sort((a, b) => b.score - a.score)
					.slice(0, limit)
					.map(({ page }) => ({
						title: page.title,
						type: page.type,
						path: page.path,
						url: page.url,
						date: page.date,
						tags: page.tags,
						description: page.description,
					}));

				return textResult({
					query,
					count: scored.length,
					results: scored,
				});
			},
		},
		{
			name: 'list_pages',
			title: 'List Site Pages',
			description:
				'List all documentation pages and blog articles available on beligh-tools.github.io.',
			annotations: { readOnlyHint: true },
			inputSchema: {
				type: 'object',
				properties: {
					type: {
						type: 'string',
						enum: ['all', 'doc', 'blog'],
						description: 'Filter by "doc", "blog", or "all" (default "all").',
					},
					tag: {
						type: 'string',
						description: 'Optional tag to filter blog posts.',
					},
				},
			},
			async execute({ type = 'all', tag } = {}) {
				const index = await loadIndex();
				const normalizedTag = tag ? String(tag).toLowerCase() : null;

				const pages = index.pages
					.filter((page) => {
						if (type !== 'all' && page.type !== type) return false;
						if (normalizedTag && !page.tags.some((t) => t.toLowerCase() === normalizedTag)) {
							return false;
						}
						return true;
					})
					.map((page) => ({
						title: page.title,
						type: page.type,
						slug: page.slug,
						path: page.path,
						url: page.url,
						date: page.date,
						tags: page.tags,
						description: page.description,
					}));

				return textResult({ count: pages.length, pages });
			},
		},
		{
			name: 'get_page_content',
			title: 'Get Page Markdown Content',
			description:
				'Retrieve the full Markdown content of a documentation page or blog article by path or slug. If omitted, returns the current page.',
			annotations: { readOnlyHint: true },
			inputSchema: {
				type: 'object',
				properties: {
					path: {
						type: 'string',
						description:
							'Page path or slug (e.g. "/guides/deployment/", "guides/deployment", or "blog/welcome-to-beligh-tools").',
					},
				},
			},
			async execute({ path } = {}) {
				const index = await loadIndex();
				const target = String(path ?? window.location.pathname)
					.replace(/^https?:\/\/[^/]+/, '')
					.replace(/^\/+|\/+$/g, '');

				const page = index.pages.find(
					(p) =>
						p.slug === target ||
						p.path.replace(/^\/+|\/+$/g, '') === target ||
						(target === '' && p.slug === 'index')
				);

				if (!page) {
					return textResult({
						error: `Page not found for "${path ?? window.location.pathname}"`,
						availablePaths: index.pages.map((p) => p.path),
					});
				}

				return textResult({
					title: page.title,
					url: page.url,
					type: page.type,
					date: page.date,
					tags: page.tags,
					description: page.description,
					markdown: page.content,
				});
			},
		},
		{
			name: 'get_llms_txt',
			title: 'Fetch llms.txt Context',
			description:
				'Fetch the site-wide LLM documentation index (/llms.txt) or complete documentation dump (/llms-full.txt).',
			annotations: { readOnlyHint: true },
			inputSchema: {
				type: 'object',
				properties: {
					full: {
						type: 'boolean',
						description: 'Set true to fetch /llms-full.txt instead of /llms.txt (default false).',
					},
				},
			},
			async execute({ full = false } = {}) {
				const target = full ? '/llms-full.txt' : '/llms.txt';
				const res = await fetch(target);
				if (!res.ok) {
					return textResult({ error: `Failed to fetch ${target} (${res.status})` });
				}
				const text = await res.text();
				return textResult(text);
			},
		},
		{
			name: 'navigate_to_page',
			title: 'Navigate to Page',
			description:
				'Navigate the browser to a relative documentation or blog page on beligh-tools.github.io.',
			inputSchema: {
				type: 'object',
				properties: {
					path: {
						type: 'string',
						description: 'Same-origin path starting with "/" (e.g. "/blog/", "/guides/deployment/").',
					},
				},
				required: ['path'],
			},
			async execute({ path }) {
				const raw = String(path ?? '').trim();
				if (!raw.startsWith('/') || raw.startsWith('//')) {
					return textResult({ error: 'Only relative same-origin paths starting with "/" are allowed.' });
				}
				const targetUrl = new URL(raw, window.location.origin);
				if (targetUrl.origin !== window.location.origin) {
					return textResult({ error: 'Cross-origin navigation is not permitted.' });
				}
				window.location.assign(targetUrl.pathname + targetUrl.search + targetUrl.hash);
				return textResult({ navigatedTo: targetUrl.href });
			},
		},
	];

	Promise.all(tools.map((tool) => registerSafe(tool))).catch((err) => {
		console.warn('[WebMCP] Tool registration error:', err);
	});

	window.addEventListener('pagehide', () => controller.abort(), { once: true });
}
