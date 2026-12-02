import type { MetadataRoute } from "next";
import { getRegionalSite, getSiteContent } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";
import { REGION_SLUGS } from "@/lib/types";

// Rebuilt at most hourly so new gallery photos appear in the image sitemap.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const c = await getSiteContent();
  const images = [
    ...c.settings.heroImages,
    ...c.events.map((e) => e.image),
    ...c.gallery.slice(0, 20).map((g) => g.src),
  ];

  // Regional websites appear once they are published in the dashboard.
  const regions = (await Promise.all(REGION_SLUGS.map((slug) => getRegionalSite(slug)))).filter((r) => r.published);

  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: [...new Set(images)].map(absoluteUrl),
    },
    ...regions.map((r) => ({
      url: absoluteUrl(`/${r.slug}`),
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
      images: [...new Set([...r.heroImages, ...r.pastImages])].map(absoluteUrl),
    })),
  ];
}
