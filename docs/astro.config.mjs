// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightBlog from 'starlight-blog';
import starlightLlmsTxt from 'starlight-llms-txt';

// https://astro.build/config
export default defineConfig({
	site: 'https://beligh-tools.github.io',
	integrations: [
		starlight({
			title: 'beligh-tools',
			description: 'Static GitHub Pages site built with Astro Starlight and Markdown.',
			head: [
				{
					tag: 'script',
					attrs: {
						type: 'module',
						src: '/webmcp.js',
					},
				},
			],
			plugins: [
				starlightBlog({
					authors: {
						beligh: {
							name: 'Beligh',
							url: 'https://github.com/beligh-tools',
						},
					},
				}),
				starlightLlmsTxt(),
			],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/beligh-tools/beligh-tools.github.io' }],
			sidebar: [
				{
					label: 'Guides',
					items: [
						{ label: 'Getting Started', slug: 'guides/getting-started' },
						{ label: 'Deployment', slug: 'guides/deployment' },
						{ label: 'WebMCP Support', slug: 'guides/webmcp' },
					],
				},
				{
					label: 'About',
					slug: 'about',
				},
			],
		}),
	],
});
