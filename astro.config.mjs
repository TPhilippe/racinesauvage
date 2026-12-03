// @ts-check
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
	site: 'https://www.racinesauvage.ch',
	trailingSlash: 'always',
	integrations: [
		sitemap({
			filter: (page) => !page.includes('/boutique/panier') && !page.includes('/boutique/commande'),
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
