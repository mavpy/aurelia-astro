// Content imported from the Webflow CMS. Entry bodies are Webflow rich text (HTML inside Markdown).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (dir: string) => glob({ base: `./src/content/${dir}`, pattern: '**/*.md' });

const services = defineCollection({
  loader: md('services'),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    price: z.string(),
    icon: z.string(),
    thumbnail: z.string(),
    image: z.string(),
    order: z.number(),
  }),
});

const dentists = defineCollection({
  loader: md('dentists'),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    intro: z.string(),
    image: z.string(),
    location: z.string(),
    phone: z.string(),
    hours: z.string(),
    email: z.string(),
    socials: z.object({ facebook: z.string(), linkedin: z.string(), instagram: z.string() }).partial(),
    order: z.number(),
  }),
});

const posts = defineCollection({
  loader: md('posts'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    readTime: z.string(),
    image: z.string(),
    order: z.number(),
  }),
});

export const collections = { services, dentists, posts };
