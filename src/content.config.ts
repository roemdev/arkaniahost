import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const faq = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/faq" }),
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    category: z.enum(["general", "juegos", "bots", "soporte"]).default("general"),
    order: z.number(),
    openByDefault: z.boolean().default(false),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/testimonials" }),
  schema: z.object({
    name: z.string(),
    initials: z.string().max(3),
    community: z.string(),
    serviceType: z.string(),
    quote: z.string(),
    rating: z.number().min(1).max(5),
    order: z.number(),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/legal" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    updatedAt: z.string().optional(),
  }),
});

export const collections = { faq, testimonials, legal };
