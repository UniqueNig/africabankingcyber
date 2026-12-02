import type { RegionSlug, RegionalSite } from "@/lib/types";
import { eastAfrica } from "./east-africa";
import { southAfrica } from "./south-africa";
import { westAfrica } from "./west-africa";

/** Starter content for each regional website, keyed by URL path. */
export const regionDefaults: Record<RegionSlug, RegionalSite> = {
  "west-africa": westAfrica,
  "south-africa": southAfrica,
  "east-africa": eastAfrica,
};
