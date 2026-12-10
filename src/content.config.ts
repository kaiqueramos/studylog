import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notas' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    checkpointId: z.string().optional(),
    labPath: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { notas };
