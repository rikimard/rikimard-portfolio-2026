import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    caseStudyTitle: z.string().optional(),
    subtitle: z.string().optional(),
    category: z.string(),
    client: z.string().optional(),
    year: z.string().optional(),
    role: z.string().optional(),
    services: z.string().optional(),
    logoType: z.enum(['axiapp', 'costlabs', 'giwang-sumsel', 'call-center-ai']),
    mockupUrl: z.string().optional(),
    mockupCaption: z.string().optional(),
    metrics: z.array(
      z.object({
        value: z.string(),
        label: z.string(),
      })
    ).optional(),
  }),
});

export const collections = { projects };
