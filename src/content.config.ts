import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string(),
      location: z.string(),
      year: z.number(),
      category: z.enum(['yemek-restoran', 'hospitality', 'urun-marka', 'mekan', 'model-portre']),
      date: z.coerce.date().optional(),
      behance: z.array(z.string().url()).default([]),
      tags: z.array(z.string()).default([]),
      summary: z.string(),
      cover: image(),
      coverAlt: z.string(),
      gallery: z.array(
        z.object({
          src: image(),
          alt: z.string(),
          // full: tam genişlik · half: ikili grid · offset: sağa kaymış tekil
          layout: z.enum(['full', 'half', 'offset']).default('half'),
        }),
      ),
      credits: z.array(z.object({ role: z.string(), name: z.string() })).default([]),
      services: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      order: z.number().default(100),
      seoTitle: z.string().optional(),
      seoDescription: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
