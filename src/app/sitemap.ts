import type { MetadataRoute } from "next";
import { getSiteContent } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

// Rebuilt at most hourly so new gallery photos appear in the image sitemap.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const c = await getSiteContent();
  const images = [
    ...c.settings.heroImages,
    ...c.events.map((e) => e.image),
    ...c.gallery.slice(0, 20).map((g) => g.src),
  ];
  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: [...new Set(images)].map(absoluteUrl),
    },
  ];
}
