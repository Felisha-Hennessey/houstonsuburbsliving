import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Blog posts live in src/content/blog as Markdown files. The file name becomes the web address.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    youtube: z.string().optional(), // YouTube video ID to show at the top of the post
    towns: z.array(z.string()).default([]), // e.g. ["the-woodlands"]
    draft: z.boolean().default(false),
  }),
});
export const collections = { blog };
