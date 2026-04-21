import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projectsCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    image: z.string(),
    tags: z.array(z.string()),
    details: z.object({
      challenge: z.string(),
      solution: z.string(),
      impact: z.string(),
    }).optional(),
  }),
});

export const collections = {
  'projects': projectsCollection,
};
