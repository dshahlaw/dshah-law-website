import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { file, glob } from 'astro/loaders';

const item = z.object({ title: z.string().min(1), text: z.string().min(1) });

const site = defineCollection({
  loader: file('src/content/site.json'),
  schema: z.object({
    name: z.string().min(1),
    legalName: z.string().min(1),
    address: z.object({
      street: z.string().min(1),
      city: z.string().min(1),
      province: z.string().min(1),
      provinceCode: z.string().length(2),
      postalCode: z.string().regex(/^[A-Z]\d[A-Z] \d[A-Z]\d$/, 'Use the format M1G 2M3'),
      country: z.literal('CA'),
    }),
    phone: z.string().regex(/^\d{3}-\d{3}-\d{4}$/, 'Use the format 647-350-1497'),
    fax: z.string().regex(/^\d{3}-\d{3}-\d{4}$/, 'Use the format 647-350-1498'),
    email: z.email(),
    calendlyUrl: z
      .url()
      .refine((u) => u.startsWith('https://calendly.com/'), 'Must be a https://calendly.com/ link')
      .nullable(),
    disclaimer: z.string().min(1),
  }),
});

const lawyers = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/lawyers' }),
  schema: ({ image }) =>
    z.object({
      name: z.string().min(1),
      initials: z.string().min(1).max(3),
      role: z.string().min(1),
      order: z.number().int(),
      summary: z.string().min(1),
      outside: z.string().optional(),
      photo: image().optional(),
    }),
});

const faqs = defineCollection({
  loader: file('src/content/faqs.json'),
  schema: z.object({
    question: z.string().min(1),
    answer: z.string().min(1),
    homeOrder: z.number().int().optional(),
  }),
});

const practiceAreas = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/practice-areas' }),
  schema: z.object({
    title: z.string().min(1),
    order: z.number().int(),
    summary: z.string().min(1),
    description: z.string().min(1),
    lead: z.string().min(1),
    services: z.array(item).min(1),
    callout: item.optional(),
    steps: z.object({ heading: z.string().min(1), items: z.array(item).min(1) }).optional(),
    faqs: z.array(reference('faqs')).default([]),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    lead: z.string().min(1),
    updated: z.string().min(1),
  }),
});

export const collections = { site, lawyers, faqs, 'practice-areas': practiceAreas, pages };
