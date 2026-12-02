import type { RegionSlug, RegionalSite } from "@/lib/types";

/**
 * Blank page for a region whose brief hasn't arrived yet. It stays hidden
 * (404) until it is filled in and published in Dashboard → Event websites.
 */
export function emptyRegion(slug: RegionSlug, edition: string, logoBase: string): RegionalSite {
  return {
    slug,
    published: false,
    edition,
    strapline: "",
    heroImages: ["/backgrounds/soc-video-wall.webp"],
    logo: `/brand/${logoBase}-light.webp`,
    tileLogo: `/brand/${logoBase}.webp`,
    overviewTitle: "Event Overview",
    overviewParagraphs: [],
    focusTitle: "Key Strategic Focus Areas",
    focusAreas: [],
    driversTitle: "Key Market Drivers",
    drivers: [],
    numbersTitle: "Event in Numbers",
    numbers: [],
    expectTitle: "What to Expect",
    expect: [],
    attendTitle: "Who Should Attend?",
    attendOrganisations: [],
    attendDesignations: [],
    pastTitle: "Past Events",
    pastImages: [],
    pastVideos: [],
    topicsTitle: "Key Topics and Themes",
    topics: [],
    sponsorTitle: "Who Should Sponsor?",
    sponsorCategories: [],
    reasonsTitle: "Top Reasons to Get Involved",
    reasons: [],
    contactTitle: "Contact Us",
    contactIntro: "For Speaking and Partnership Inquiries",
  };
}
