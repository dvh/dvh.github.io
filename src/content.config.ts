import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog posts: src/content/blog/<article id>/<en|nl>.md, with images next to them.
 * Date, authors and original URL live in src/data/articles.json under the same id;
 * src/lib/blog.ts pairs the two and fails the build when a language is missing.
 */
const blog = defineCollection({
  loader: glob({ pattern: '*/{en,nl}.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(1),
    /** True for the author's own text, false for an AI translation of it. */
    isOriginal: z.boolean(),
  }),
});

export const collections = { blog };
