import mongoose, { Schema, type Model } from "mongoose";
import type {
  Advisor,
  GalleryImage,
  Partner,
  RegionalSite,
  SiteSettings,
  SummitEvent,
  Video,
} from "../lib/types";

// Next.js hot reload re-evaluates this file; reuse already-compiled models.
function model<T>(name: string, schema: Schema<T>): Model<T> {
  return (mongoose.models[name] as Model<T>) ?? mongoose.model<T>(name, schema);
}

const opts = { timestamps: true } as const;

export const EventModel = model<SummitEvent>(
  "Event",
  new Schema<SummitEvent>(
    {
      slug: { type: String, required: true, unique: true, trim: true },
      title: { type: String, required: true, trim: true },
      navLabel: { type: String, required: true, trim: true },
      city: { type: String, required: true },
      country: { type: String, required: true },
      venue: String,
      dateLabel: String,
      startDate: String,
      endDate: String,
      websiteUrl: String,
      image: { type: String, required: true },
      logo: String,
      order: { type: Number, default: 0, index: true },
    },
    opts,
  ),
);

export const AdvisorModel = model<Advisor>(
  "Advisor",
  new Schema<Advisor>(
    {
      name: { type: String, required: true, trim: true },
      role: { type: String, required: true },
      organization: { type: String, required: true },
      country: String,
      photo: { type: String, required: true },
      order: { type: Number, default: 0, index: true },
    },
    opts,
  ),
);

export const PartnerModel = model<Partner>(
  "Partner",
  new Schema<Partner>(
    {
      name: { type: String, required: true, trim: true },
      logo: { type: String, required: true },
      url: String,
      category: { type: String, enum: ["past", "media"], required: true, index: true },
      order: { type: Number, default: 0 },
    },
    opts,
  ),
);

export const GalleryImageModel = model<GalleryImage>(
  "GalleryImage",
  new Schema<GalleryImage>(
    {
      src: { type: String, required: true },
      alt: { type: String, default: "" },
      order: { type: Number, default: 0, index: true },
    },
    opts,
  ),
);

export const VideoModel = model<Video>(
  "Video",
  new Schema<Video>(
    {
      youtubeId: { type: String, required: true, trim: true },
      kind: { type: String, enum: ["highlight", "testimonial"], required: true, index: true },
      title: { type: String, required: true },
      label: String,
      person: String,
      role: String,
      order: { type: Number, default: 0 },
    },
    opts,
  ),
);

/** Single document holding site-wide text and contact details. */
export const SettingsModel = model<SiteSettings & { key: string }>(
  "Settings",
  new Schema<SiteSettings & { key: string }>(
    {
      key: { type: String, default: "site", unique: true },
      heroTitle: String,
      heroSubtitle: String,
      heroImages: [String],
      aboutTitle: String,
      aboutParagraphs: [String],
      aboutImage: String,
      eventsBg: String,
      partnersBg: String,
      testimonialsBg: String,
      contactEmail: String,
      contactPhone: String,
      seoTitle: String,
      seoDescription: String,
      organizerName: String,
      organizerLogo: String,
      linkedinUrl: String,
      xUrl: String,
      instagramUrl: String,
    },
    opts,
  ),
);

export type AdminUser = { email: string; name: string; passwordHash: string };

/** Dashboard login accounts. Create one with `npm run create-admin`. */
export const AdminUserModel = model<AdminUser>(
  "AdminUser",
  new Schema<AdminUser>(
    {
      email: { type: String, required: true, unique: true, lowercase: true, trim: true },
      name: { type: String, required: true, trim: true },
      passwordHash: { type: String, required: true, select: false },
    },
    opts,
  ),
);

const titledText = new Schema({ title: String, text: String }, { _id: false });

/** One document per regional website (/west-africa, …). Fields mirror RegionalSite. */
export const RegionalSiteModel = model<RegionalSite>(
  "RegionalSite",
  new Schema<RegionalSite>(
    {
      slug: { type: String, required: true, unique: true },
      published: Boolean,
      edition: String,
      strapline: String,
      heroImages: [String],
      logo: String,
      tileLogo: String,
      overviewTitle: String,
      overviewParagraphs: [String],
      overviewImage: String,
      focusTitle: String,
      focusAreas: [titledText],
      focusClosingTitle: String,
      focusClosingText: String,
      driversTitle: String,
      drivers: [titledText],
      numbersTitle: String,
      numbers: [new Schema({ value: String, label: String }, { _id: false })],
      numbersImage: String,
      expectTitle: String,
      expect: [String],
      attendTitle: String,
      attendOrganisations: [String],
      attendDesignations: [String],
      attendImage: String,
      pastTitle: String,
      pastEventName: String,
      pastImages: [String],
      pastVideos: [String],
      topicsTitle: String,
      topics: [String],
      sponsorTitle: String,
      sponsorIntro: String,
      sponsorCategories: [new Schema({ title: String, items: [String] }, { _id: false })],
      reasonsTitle: String,
      reasons: [titledText],
      contactTitle: String,
      contactIntro: String,
      seoTitle: String,
      seoDescription: String,
    },
    opts,
  ),
);
