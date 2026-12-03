import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const workshops = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/workshops' }),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		duration: z.string(),
		season: z.string(),
		capacity: z.number(),
		price: z.number().nullable(),
		order: z.number(),
	}),
});

const events = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		date: z.coerce.date(),
		endDate: z.coerce.date().optional(),
		time: z.string().optional(),
		place: z.string(),
	}),
});

export const collections = { workshops, events };
