import type { ImageMetadata } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";

export function heroFor(entry: CollectionEntry<"artikel">): ImageMetadata {
  return entry.data.hero;
}

export async function semuaArtikel(): Promise<CollectionEntry<"artikel">[]> {
  const items = await getCollection("artikel");
  return items.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function formatTanggal(date: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
