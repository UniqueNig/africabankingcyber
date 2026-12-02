import "server-only";
import { cache } from "react";
import { connectDb, isDbConfigured } from "./db";
import { defaultContent } from "./defaults";
import type { SiteContent } from "./types";
import {
  AdvisorModel,
  EventModel,
  GalleryImageModel,
  PartnerModel,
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
