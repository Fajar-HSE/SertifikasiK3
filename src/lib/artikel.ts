import type { ImageMetadata } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";
import trainingClass from "../assets/img/training-class.jpg";
import scaffold from "../assets/img/scaffold-silhouette.jpg";
import engineerHelmet from "../assets/img/engineer-helmet.jpg";
import foreman from "../assets/img/foreman.jpg";

const heroImages: Record<string, ImageMetadata> = {
  "training-class.jpg": trainingClass,
  "scaffold-silhouette.jpg": scaffold,
  "engineer-helmet.jpg": engineerHelmet,
  "foreman.jpg": foreman,
};

export function heroFor(entry: CollectionEntry<"artikel">): ImageMetadata {
  return heroImages[entry.data.hero] ?? trainingClass;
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
