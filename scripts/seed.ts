// Copies the starter content into MongoDB. Replaces existing content.
// Usage: npm run seed
import { config } from "dotenv";
config({ path: [".env.local", ".env"], quiet: true });
import mongoose from "mongoose";
import { defaultContent as c } from "../src/lib/defaults";
import { regionDefaults } from "../src/content/regions";
import {
  AdvisorModel,
  EventModel,
  GalleryImageModel,
  PartnerModel,
  RegionalSiteModel,
  SettingsModel,
  VideoModel,
} from "../src/models";

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Set MONGODB_URI in .env.local or .env first.");
  await mongoose.connect(uri);

  await Promise.all([
    EventModel.deleteMany({}),
    AdvisorModel.deleteMany({}),
    PartnerModel.deleteMany({}),
    GalleryImageModel.deleteMany({}),
    VideoModel.deleteMany({}),
  ]);

  await SettingsModel.findOneAndUpdate({ key: "site" }, { key: "site", ...c.settings }, { upsert: true });
  await EventModel.insertMany(c.events);
  if (c.advisors.length) await AdvisorModel.insertMany(c.advisors);
  await PartnerModel.insertMany([...c.partners, ...c.mediaPartners]);
  await GalleryImageModel.insertMany(c.gallery);
  await VideoModel.insertMany([...c.videos, ...c.testimonials]);
  for (const site of Object.values(regionDefaults)) {
    await RegionalSiteModel.findOneAndUpdate({ slug: site.slug }, site, { upsert: true });
  }

  console.log("Seeded MongoDB with starter content.");
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
