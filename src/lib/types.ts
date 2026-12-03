export type SummitEvent = {
  slug: string;
  title: string;
  /** Short label used in the header menu, e.g. "West Africa". */
  navLabel: string;
  city: string;
  country: string;
  venue?: string;
  /** Free text so the client can write "June 10 – 11, 2027" or "Q3 2027". */
  dateLabel?: string;
  /** YYYY-MM-DD, for Google event results (structured data). */
  startDate?: string;
  endDate?: string;
  websiteUrl?: string;
  image: string;
  logo?: string;
  order: number;
};

export type Advisor = {
  name: string;
  role: string;
  organization: string;
  country?: string;
  photo: string;
  order: number;
};

export type PartnerCategory = "past" | "media";

export type Partner = {
  name: string;
  logo: string;
  url?: string;
  category: PartnerCategory;
  order: number;
};

export type GalleryImage = {
  src: string;
  alt: string;
  order: number;
};

export type VideoKind = "highlight" | "testimonial";

export type Video = {
  youtubeId: string;
  kind: VideoKind;
  title: string;
  /** Small gold label above the title, e.g. "Highlights · The AI Forum Nigeria". */
  label?: string;
  person?: string;
  role?: string;
  order: number;
};

export type SiteSettings = {
  heroTitle: string;
  heroSubtitle: string;
  heroImages: string[];
  aboutTitle: string;
  aboutParagraphs: string[];
  aboutImage: string;
  /** Photo backgrounds for the three photo sections. */
  eventsBg: string;
  partnersBg: string;
  testimonialsBg: string;
  contactEmail: string;
  contactPhone: string;
  /** Search result title/description for the home page (optional overrides). */
  seoTitle?: string;
  seoDescription?: string;
  organizerName: string;
  organizerLogo?: string;
  /** Footer icons always show; each becomes a link once its URL is set. */
  linkedinUrl?: string;
  xUrl?: string;
  instagramUrl?: string;
};

export type SiteContent = {
  settings: SiteSettings;
  events: SummitEvent[];
  advisors: Advisor[];
  partners: Partner[];
  mediaPartners: Partner[];
  gallery: GalleryImage[];
  videos: Video[];
  testimonials: Video[];
};

/* ------------------------------------------------------------------ */
/* Regional event websites (/west-africa, /south-africa, /east-africa) */
/* ------------------------------------------------------------------ */

export const REGION_SLUGS = ["west-africa", "south-africa", "east-africa"] as const;
export type RegionSlug = (typeof REGION_SLUGS)[number];

export type TitledText = { title: string; text: string };
export type Stat = { value: string; label: string };
export type ItemGroup = { title: string; items: string[] };

/**
 * One regional event website: the event's own brief, shown above the shared
 * sections (partners → footer). Date, city and venue come from the matching
 * Event card (same slug), so they are edited in one place.
 */
export type RegionalSite = {
  slug: RegionSlug;
  /** Off until the brief is filled in: the page then returns 404. */
  published: boolean;
  /** Country or edition name shown with the region, e.g. "Nigeria". */
  edition: string;
  strapline: string;
  heroImages: string[];
  /** Light (white-text) logo for the banner circle. */
  logo: string;
  /** Logo on a white tile, for the header and footer. */
  tileLogo: string;

  overviewTitle: string;
  overviewParagraphs: string[];
  /** Landscape photo beside the overview text. */
  overviewImage?: string;

  focusTitle: string;
  focusAreas: TitledText[];
  focusClosingTitle?: string;
  focusClosingText?: string;

  driversTitle: string;
  drivers: TitledText[];

  numbersTitle: string;
  numbers: Stat[];
  /** Background photo for Event in Numbers (an audience shot works best). */
  numbersImage?: string;

  expectTitle: string;
  expect: string[];

  attendTitle: string;
  attendOrganisations: string[];
  attendDesignations: string[];
  /** Photo shown in the ringed circle beside the designations. */
  attendImage?: string;

  pastTitle: string;
  pastEventName?: string;
  pastImages: string[];
  pastVideos: string[];

  topicsTitle: string;
  topics: string[];

  sponsorTitle: string;
  sponsorIntro?: string;
  sponsorCategories: ItemGroup[];

  reasonsTitle: string;
  reasons: TitledText[];

  contactTitle: string;
  contactIntro: string;

  seoTitle?: string;
  seoDescription?: string;
};
