import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const workshops = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/workshops' }),
	schema: z.object({
		title: z.string(),
		summary: z.string().optional(),
		date: z.coerce.date(),
		time: z.string().optional(),
		duration: z.string(),
		capacity: z.number(),
		price: z.number().nullable(),
	}),
});

const events = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		date: z.coerce.date(),
		endDate: z.coerce.date().optional(),
		dateLabel: z.string().optional(),
		time: z.string().optional(),
		place: z.string(),
	}),
});

export const collections = { workshops, events };
