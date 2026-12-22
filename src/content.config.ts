import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const artikel = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/artikel" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    // Judul pendek untuk tag <title> dan kartu bagikan. Bila kosong, pakai title.
    seoTitle: z.string().optional(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    kategori: z.string(),
    hero: image(),
    heroAlt: z.string(),
    heroCredit: z.string(),
  }),
});

export const collections = { artikel };
