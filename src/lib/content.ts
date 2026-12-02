import "server-only";
import { cache } from "react";
import { connectDb, isDbConfigured } from "./db";
import { defaultContent } from "./defaults";
import type { RegionSlug, RegionalSite, SiteContent } from "./types";
import { regionDefaults } from "@/content/regions";
import {
  AdvisorModel,
  EventModel,
  GalleryImageModel,
  PartnerModel,
  RegionalSiteModel,
  SettingsModel,
  VideoModel,
} from "@/models";

/** Strip Mongo internals so the result can be passed to client components. */
function plain<T>(docs: unknown): T {
  return JSON.parse(
    JSON.stringify(docs, (key, value) =>
      key === "_id" || key === "__v" || key === "createdAt" || key === "updatedAt" || key === "key"
        ? undefined
        : value,
    ),
  );
}

/** Cached per request, so metadata and the page share one database read. */
export const getSiteContent = cache(async function getSiteContent(): Promise<SiteContent> {
  if (!isDbConfigured()) return defaultContent;

  try {
    await connectDb();
    const byOrder = { order: 1 } as const;
    const [settings, events, advisors, partners, gallery, videos] = await Promise.all([
      SettingsModel.findOne({ key: "site" }).lean(),
      EventModel.find().sort(byOrder).lean(),
      AdvisorModel.find().sort(byOrder).lean(),
      PartnerModel.find().sort(byOrder).lean(),
      GalleryImageModel.find().sort(byOrder).lean(),
      VideoModel.find().sort(byOrder).lean(),
    ]);

    return plain<SiteContent>({
      settings: { ...defaultContent.settings, ...(settings ?? {}) },
      events,
      advisors,
      partners: partners.filter((p) => p.category === "past"),
      mediaPartners: partners.filter((p) => p.category === "media"),
      gallery,
      videos: videos.filter((v) => v.kind === "highlight"),
      testimonials: videos.filter((v) => v.kind === "testimonial"),
    });
  } catch (err) {
    // Keep the public site up if the database is unreachable.
    console.error("[content] falling back to defaults:", err);
    return defaultContent;
  }
});

/* ------------------------------------------------------------------ */
/* Regional websites                                                   */
/* ------------------------------------------------------------------ */

/**
 * Starter content overlaid with whatever is saved in the dashboard.
 * Fields saved as empty (null) stay empty; fields never saved use the starter text.
 */
export function mergeRegional(slug: RegionSlug, saved: Record<string, unknown> | null): RegionalSite {
  const base = regionDefaults[slug];
  if (!saved) return base;
  const merged: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(saved)) {
    if (k === "_id" || k === "__v" || k === "createdAt" || k === "updatedAt") continue;
    merged[k] = v === null ? undefined : v;
  }
  return JSON.parse(JSON.stringify({ ...merged, slug }));
}

export const getRegionalSite = cache(async function getRegionalSite(slug: RegionSlug): Promise<RegionalSite> {
  if (!isDbConfigured()) return regionDefaults[slug];
  try {
    await connectDb();
    const doc = await RegionalSiteModel.findOne({ slug }).lean();
    return mergeRegional(slug, doc as Record<string, unknown> | null);
  } catch (err) {
    console.error("[content] regional site falling back to defaults:", err);
    return regionDefaults[slug];
  }
});
