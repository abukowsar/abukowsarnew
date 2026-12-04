import type { MetadataRoute } from "next";
import { books } from "@/data/books";
import { models } from "@/data/models";

const base = "https://www.abukowsar.site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/portfolio`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/resume`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/books`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/news`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...books
      .filter((b) => b.reader)
      .map((b) => ({ url: `${base}/books/${b.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...models.map((m) => ({ url: `${base}/models/${m.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
