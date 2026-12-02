import "server-only";
import type { Model } from "mongoose";
import { connectDb } from "../db";
import { defaultContent } from "../defaults";
import { mergeRegional } from "../content";
import type { RegionSlug, RegionalSite, SiteSettings } from "../types";
import type { CollectionConfig } from "./collections";
import {
  AdvisorModel,
  EventModel,
  GalleryImageModel,
  PartnerModel,
  RegionalSiteModel,
  SettingsModel,
  VideoModel,
} from "@/models";

export const MODELS: Record<CollectionConfig["model"], Model<Record<string, unknown>>> = {
  Event: EventModel as unknown as Model<Record<string, unknown>>,
  Advisor: AdvisorModel as unknown as Model<Record<string, unknown>>,
  Partner: PartnerModel as unknown as Model<Record<string, unknown>>,
  GalleryImage: GalleryImageModel as unknown as Model<Record<string, unknown>>,
  Video: VideoModel as unknown as Model<Record<string, unknown>>,
};

export type AdminItem = Record<string, unknown> & { id: string; order: number };

/** Plain, client-safe objects with a string `id`. */
function toPlain(doc: Record<string, unknown>): AdminItem {
  const { _id, __v, createdAt, updatedAt, ...rest } = doc;
  void __v;
  void createdAt;
  void updatedAt;
  return JSON.parse(JSON.stringify({ ...rest, id: String(_id) }));
}

export async function listItems(c: CollectionConfig): Promise<AdminItem[]> {
  await connectDb();
  const docs = await MODELS[c.model].find(c.fixed ?? {}).sort({ order: 1, createdAt: 1 }).lean();
  return (docs as Record<string, unknown>[]).map(toPlain);
}

export async function countItems(c: CollectionConfig) {
  await connectDb();
  return MODELS[c.model].countDocuments(c.fixed ?? {});
}

export async function getSettings(): Promise<SiteSettings> {
  await connectDb();
  const doc = await SettingsModel.findOne({ key: "site" }).lean();
  if (!doc) return defaultContent.settings;
  const { _id, __v, key, createdAt, updatedAt, ...rest } = doc as Record<string, unknown>;
  void _id;
  void __v;
  void key;
  void createdAt;
  void updatedAt;
  return JSON.parse(JSON.stringify({ ...defaultContent.settings, ...rest }));
}

/** The regional page as the form should show it: saved values over the starter content. */
export async function getRegionalSiteForAdmin(slug: RegionSlug): Promise<RegionalSite> {
  await connectDb();
  const doc = await RegionalSiteModel.findOne({ slug }).lean();
  return mergeRegional(slug, doc as Record<string, unknown> | null);
}
