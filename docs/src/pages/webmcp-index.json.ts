import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
	const entries = await getCollection('docs');
	const origin = site?.origin ?? 'https://beligh-tools.github.io';

	const pages = entries
		.map((entry) => {
			const slug = entry.id === 'index' ? '' : entry.id;
			const path = slug ? `/${slug}/` : '/';
			const isBlog = entry.id.startsWith('blog/');
			const data = entry.data as {
				title: string;
				description?: string;
				date?: Date;
				tags?: string[];
				excerpt?: string;
			};

			return {
				slug: entry.id,
				path,
				url: `${origin}${path}`,
				type: isBlog ? 'blog' : 'doc',
				title: data.title,
				description: data.description ?? data.excerpt ?? '',
				date: data.date ? data.date.toISOString().slice(0, 10) : null,
				tags: Array.isArray(data.tags) ? data.tags : [],
				content: entry.body ?? '',
			};
		})
		.sort((a, b) => a.path.localeCompare(b.path));

	return new Response(
		JSON.stringify({
			site: origin,
			title: 'beligh-tools',
			generatedAt: new Date().toISOString(),
			pages,
		}),
		{
			headers: {
				'Content-Type': 'application/json; charset=utf-8',
			},
		}
	);
};
