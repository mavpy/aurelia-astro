// Content imported from the Webflow CMS. Entry bodies are Webflow rich text (HTML inside Markdown).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (dir: string) => glob({ base: `./src/content/${dir}`, pattern: '*.md' });

// Translations: src/content/<collection>/<uk|tr>/<same file name>.md with the translated body and
// only the translated fields; everything else (image, price, order...) comes from the English entry.
const translated = (dir: string) => glob({ base: `./src/content/${dir}`, pattern: '{uk,tr}/*.md' });
const text = z.string().optional();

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

export const collections = {
  services,
  dentists,
  posts,
  servicesI18n: defineCollection({ loader: translated('services'), schema: z.object({ title: text, summary: text }).strict() }),
  dentistsI18n: defineCollection({ loader: translated('dentists'), schema: z.object({ role: text, intro: text }).strict() }),
  postsI18n: defineCollection({ loader: translated('posts'), schema: z.object({ title: text, description: text }).strict() }),
};
