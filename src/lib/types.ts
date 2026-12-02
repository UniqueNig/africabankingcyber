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
