import "server-only";
import { getRegionalSite, getSiteContent } from "./content";
import { defaultContent } from "./defaults";
import { renderOgImage } from "./og-image";
import type { RegionSlug } from "./types";

const OG_LOGO_WIDTH: Record<RegionSlug, number> = { "west-africa": 250, "south-africa": 234, "east-africa": 210 };

/** Link-preview image for a regional page: region, city and date over the shared design. */
export async function renderRegionalOgImage(slug: RegionSlug) {
  const [content, site] = await Promise.all([getSiteContent(), getRegionalSite(slug)]);
  const event = content.events.find((e) => e.slug === slug) ?? defaultContent.events.find((e) => e.slug === slug)!;
  return renderOgImage({
    eyebrow: [event.navLabel, event.city, event.dateLabel ?? "Date TBA"],
    subtitle: site.strapline || `${event.city}, ${event.country}`,
    logo: { file: `logo-${slug}.png`, width: OG_LOGO_WIDTH[slug] },
  });
}

export const regionalOgAlt = (region: string) =>
  `Africa Banking Cyber-AI & Resilience Summit — ${region}. Organised by OLAK Events.`;
