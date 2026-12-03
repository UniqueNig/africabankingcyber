/**
 * Describes every editable list in the dashboard. Shared by the server
 * (validation, queries) and the client (forms), so keep it plain data.
 */

export type FieldType =
  | "text"
  | "textarea"
  | "url"
  | "email"
  | "number"
  | "date"
  | "select"
  | "image"
  | "images"
  | "paragraphs"
  | "links"
  /** One entry per line: a list of short strings. */
  | "lines"
  /** List of { title, text } cards. */
  | "items"
  /** List of { value, label } figures, e.g. "300+" / "Attendees". */
  | "stats"
  /** List of { title, items[] } groups. */
  | "groups"
  /** YouTube links or IDs, one per line. */
  | "youtubeList"
  | "boolean";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  help?: string;
  options?: { value: string; label: string }[];
  /** Upload folder in Cloudinary. */
  folder?: string;
};

export type CollectionKey =
  | "events"
  | "advisors"
  | "partners-past"
  | "partners-media"
  | "gallery"
  | "videos"
  | "testimonials";

export type CollectionConfig = {
  key: CollectionKey;
  label: string;
  singular: string;
  description: string;
  model: "Event" | "Advisor" | "Partner" | "GalleryImage" | "Video";
  /** Values every item in this list has (e.g. partner category). */
  fixed?: Record<string, string>;
  fields: Field[];
  titleField: string;
  subtitleField?: string;
  imageField?: string;
  /** youtubeId field: show the YouTube thumbnail in the list. */
  youtubeField?: string;
  /** Allow selecting many images at once to create one item per image. */
  bulkImageField?: string;
};

export const COLLECTIONS: CollectionConfig[] = [
  {
    key: "events",
    label: "Events",
    singular: "Event",
    description: "The cards under “Our Upcoming Events Across Africa”, also used for the header menu.",
    model: "Event",
    titleField: "title",
    subtitleField: "city",
    imageField: "image",
    fields: [
      { name: "title", label: "Event name", type: "text", required: true },
      { name: "navLabel", label: "Menu label", type: "text", required: true, placeholder: "West Africa", help: "Short name shown in the header menu." },
      { name: "slug", label: "Slug", type: "text", required: true, placeholder: "west-africa", help: "Lowercase letters, numbers and dashes. Must be unique." },
      { name: "city", label: "City", type: "text", required: true },
      { name: "country", label: "Country", type: "text", required: true },
      { name: "venue", label: "Venue", type: "text", placeholder: "Eko Hotel & Suites" },
      { name: "dateLabel", label: "Date (as shown on the site)", type: "text", placeholder: "June 10 – 11, 2027", help: "Leave empty to show “Date to be announced”." },
      { name: "startDate", label: "Start date (for Google)", type: "date", help: "Lets Google show the event in search results. Visitors see the text above." },
      { name: "endDate", label: "End date (for Google)", type: "date" },
      { name: "websiteUrl", label: "Website link", type: "text", placeholder: "/west-africa or https://…", help: "Where “View Website” and the header menu go. Use /west-africa, /south-africa or /east-africa for the regional pages on this site." },
      { name: "image", label: "Card image", type: "image", required: true, folder: "events" },
      { name: "logo", label: "Event logo", type: "image", folder: "events" },
    ],
  },
  {
    key: "advisors",
    label: "Global Advisors",
    singular: "Advisor",
    description: "People shown in the Global Advisors section. The section stays hidden on the website until at least one advisor is added.",
    model: "Advisor",
    titleField: "name",
    subtitleField: "organization",
    imageField: "photo",
    fields: [
      { name: "name", label: "Full name", type: "text", required: true },
      { name: "role", label: "Role / title", type: "text", required: true },
      { name: "organization", label: "Organization", type: "text", required: true },
      { name: "country", label: "Country", type: "text" },
      { name: "photo", label: "Photo", type: "image", required: true, folder: "advisors", help: "Portrait, at least 600×800px." },
    ],
  },
  {
    key: "partners-past",
    label: "Past Event Partners",
    singular: "Partner",
    description: "Logos in the Past Event Partners slideshow.",
    model: "Partner",
    fixed: { category: "past" },
    titleField: "name",
    imageField: "logo",
    fields: [
      { name: "name", label: "Company name", type: "text", required: true },
      { name: "logo", label: "Logo", type: "image", required: true, folder: "partners", help: "PNG/SVG with a transparent or white background." },
      { name: "url", label: "Website link", type: "url" },
    ],
  },
  {
    key: "partners-media",
    label: "Media Partners",
    singular: "Media partner",
    description: "Logos in the Regional Media Partners grid.",
    model: "Partner",
    fixed: { category: "media" },
    titleField: "name",
    imageField: "logo",
    fields: [
      { name: "name", label: "Company name", type: "text", required: true },
      { name: "logo", label: "Logo", type: "image", required: true, folder: "media" },
      { name: "url", label: "Website link", type: "url" },
    ],
  },
  {
    key: "gallery",
    label: "Gallery",
    singular: "Photo",
    description: "Photos in “Our Past Events in Pictures”. Select several files at once to add them in bulk.",
    model: "GalleryImage",
    titleField: "alt",
    imageField: "src",
    bulkImageField: "src",
    fields: [
      { name: "src", label: "Photo", type: "image", required: true, folder: "gallery" },
      { name: "alt", label: "Description", type: "text", placeholder: "Panel session on AI and cybersecurity", help: "Read aloud by screen readers." },
    ],
  },
  {
    key: "videos",
    label: "Event Videos",
    singular: "Video",
    description: "YouTube videos in “Our Events in Videos”.",
    model: "Video",
    fixed: { kind: "highlight" },
    titleField: "title",
    subtitleField: "label",
    youtubeField: "youtubeId",
    fields: [
      { name: "youtubeId", label: "YouTube link or ID", type: "text", required: true, placeholder: "https://youtu.be/heEN8dzOpMY" },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "label", label: "Small label", type: "text", placeholder: "Highlights" },
    ],
  },
  {
    key: "testimonials",
    label: "Testimonials",
    singular: "Testimonial",
    description: "Vertical video cards in “Testimonials from our Community”.",
    model: "Video",
    fixed: { kind: "testimonial" },
    titleField: "person",
    subtitleField: "role",
    youtubeField: "youtubeId",
    fields: [
      { name: "youtubeId", label: "YouTube link or ID", type: "text", required: true, placeholder: "https://youtu.be/VpMSv1F0D1o" },
      { name: "person", label: "Person's name", type: "text", required: true },
      { name: "role", label: "Role and company", type: "text", required: true },
      { name: "label", label: "Event badge", type: "text", placeholder: "The AI Forum Nigeria" },
      { name: "title", label: "Video title", type: "text", required: true, placeholder: "Key takeaways from The AI Forum Nigeria" },
    ],
  },
];

export const SETTINGS_FIELDS: { section: string; fields: Field[] }[] = [
  {
    section: "Hero",
    fields: [
      { name: "heroTitle", label: "Title", type: "text", required: true },
      { name: "heroSubtitle", label: "Subtitle", type: "textarea", required: true },
      { name: "heroImages", label: "Slideshow images", type: "images", required: true, folder: "hero", help: "Landscape photos, at least 1920px wide." },
    ],
  },
  {
    section: "About the Summit",
    fields: [
      { name: "aboutTitle", label: "Heading", type: "text", required: true },
      { name: "aboutParagraphs", label: "Paragraphs", type: "paragraphs", required: true },
      { name: "aboutImage", label: "Image", type: "image", required: true, folder: "about" },
    ],
  },
  {
    section: "SEO (Google & link previews)",
    fields: [
      { name: "seoTitle", label: "Search title", type: "text", placeholder: "Africa Banking Cyber-AI & Resilience Summit", help: "Shown as the blue link in Google. Aim for under 60 characters. Leave empty for the default." },
      { name: "seoDescription", label: "Search description", type: "textarea", help: "Shown under the link in Google and in link previews. Aim for 120–160 characters. Leave empty for the default." },
    ],
  },
  {
    section: "Section backgrounds",
    fields: [
      { name: "eventsBg", label: "Upcoming Events background", type: "image", folder: "backgrounds", help: "Wide event photo. It is tinted navy and darkened automatically." },
      { name: "partnersBg", label: "Past Event Partners background", type: "image", folder: "backgrounds" },
      { name: "testimonialsBg", label: "Testimonials background", type: "image", folder: "backgrounds" },
    ],
  },
  {
    section: "Footer & contact",
    fields: [
      { name: "organizerName", label: "Organizer name", type: "text", required: true },
      { name: "organizerLogo", label: "Organizer logo", type: "image", folder: "brand" },
      { name: "contactEmail", label: "Contact email", type: "email", required: true },
      { name: "contactPhone", label: "Contact phone", type: "text", required: true },
      { name: "linkedinUrl", label: "LinkedIn link", type: "url", placeholder: "https://www.linkedin.com/company/…", help: "Leave empty to show the icon without a link." },
      { name: "xUrl", label: "X (Twitter) link", type: "url", placeholder: "https://x.com/…" },
      { name: "instagramUrl", label: "Instagram link", type: "url", placeholder: "https://www.instagram.com/…" },
    ],
  },
];

export function getCollection(key: string) {
  return COLLECTIONS.find((c) => c.key === key);
}

/* ------------------------------------------------------------------ */
/* Regional event websites                                             */
/* ------------------------------------------------------------------ */

export type FieldSection = { section: string; note?: string; fields: Field[] };

export const REGION_PAGES = [
  { slug: "west-africa", label: "West Africa" },
  { slug: "south-africa", label: "South Africa" },
  { slug: "east-africa", label: "East Africa" },
] as const;

const linesHelp = "One per line.";

export const REGION_FIELDS: FieldSection[] = [
  {
    section: "Page & banner",
    note: "The date, city and venue come from Dashboard → Events (the card with the same name), so they only need changing there.",
    fields: [
      { name: "published", label: "Show this page on the website", type: "boolean", help: "While off, the page address shows “page not found”. Turn on once the brief is filled in." },
      { name: "edition", label: "Country / edition", type: "text", required: true, placeholder: "Nigeria", help: "Shown as “Nigeria Edition” in the banner." },
      { name: "strapline", label: "Strapline", type: "textarea", required: true },
      { name: "heroImages", label: "Banner images", type: "images", required: true, folder: "regions", help: "Landscape images, at least 1920px wide. Several images play as a slideshow." },
      { name: "logo", label: "Logo for the banner circle", type: "image", required: true, folder: "regions", help: "White-text version, transparent background." },
      { name: "tileLogo", label: "Logo for the header and footer", type: "image", required: true, folder: "regions", help: "Shown on a white tile." },
    ],
  },
  {
    section: "Event Overview",
    fields: [
      { name: "overviewTitle", label: "Heading", type: "text", required: true },
      { name: "overviewParagraphs", label: "Paragraphs", type: "paragraphs", help: "The first paragraph shows in full; the rest open with “Read more”." },
      { name: "overviewImage", label: "Picture", type: "image", folder: "regions", help: "Landscape photo (e.g. from a past event), at least 1200px wide." },
    ],
  },
  {
    section: "Key Strategic Focus Areas",
    fields: [
      { name: "focusTitle", label: "Heading", type: "text", required: true },
      { name: "focusAreas", label: "Focus areas", type: "items" },
      { name: "focusClosingTitle", label: "Closing statement — heading", type: "text", placeholder: "Future-Proofing Financial Services and Digital Trust" },
      { name: "focusClosingText", label: "Closing statement — text", type: "textarea" },
    ],
  },
  {
    section: "Key Market Drivers",
    fields: [
      { name: "driversTitle", label: "Heading", type: "text", required: true },
      { name: "drivers", label: "Market drivers", type: "items" },
    ],
  },
  {
    section: "Event in Numbers",
    fields: [
      { name: "numbersTitle", label: "Heading", type: "text", required: true },
      { name: "numbers", label: "Figures", type: "stats", help: "The first figure goes in the big circle; the rest are listed beside it. The number counts up on screen. Write it as it should read, e.g. 300+ or 85%." },
      { name: "numbersImage", label: "Background picture", type: "image", folder: "regions", help: "Landscape photo of an audience, at least 1920px wide. It is darkened and tinted blue." },
    ],
  },
  {
    section: "Key Topics and Themes",
    fields: [
      { name: "topicsTitle", label: "Heading", type: "text", required: true },
      { name: "topics", label: "Topics", type: "lines", help: linesHelp },
    ],
  },
  {
    section: "What to Expect",
    fields: [
      { name: "expectTitle", label: "Heading", type: "text", required: true },
      { name: "expect", label: "Items", type: "lines", help: linesHelp },
    ],
  },
  {
    section: "Who Should Attend",
    fields: [
      { name: "attendTitle", label: "Heading", type: "text", required: true },
      { name: "attendOrganisations", label: "Senior decision makers from", type: "lines", help: linesHelp },
      { name: "attendDesignations", label: "Target designations include", type: "lines", help: linesHelp },
      { name: "attendImage", label: "Picture", type: "image", folder: "regions", help: "Shown in a circle, so a photo of delegates with faces near the middle works best." },
    ],
  },
  {
    section: "Past Events",
    fields: [
      { name: "pastTitle", label: "Heading", type: "text", required: true, placeholder: "Past Events on AI" },
      { name: "pastEventName", label: "Event name", type: "text", placeholder: "1st AI Forum Nigeria", help: "Shown under the section title and on each video." },
      { name: "pastImages", label: "Pictures", type: "images", folder: "regions" },
      { name: "pastVideos", label: "Videos", type: "youtubeList", help: "YouTube links, one per line." },
    ],
  },
  {
    section: "Who Should Sponsor",
    fields: [
      { name: "sponsorTitle", label: "Heading", type: "text", required: true },
      { name: "sponsorIntro", label: "Introduction", type: "textarea" },
      { name: "sponsorCategories", label: "Sponsor categories", type: "groups" },
    ],
  },
  {
    section: "Top Reasons to Get Involved",
    fields: [
      { name: "reasonsTitle", label: "Heading", type: "text", required: true },
      { name: "reasons", label: "Reasons", type: "items" },
    ],
  },
  {
    section: "Contact Us",
    note: "The email and phone number come from Site settings → Footer & contact.",
    fields: [
      { name: "contactTitle", label: "Heading", type: "text", required: true },
      { name: "contactIntro", label: "Line under the heading", type: "text", required: true },
    ],
  },
  {
    section: "SEO (Google & link previews)",
    fields: [
      { name: "seoTitle", label: "Search title", type: "text", help: "Shown as the blue link in Google. Aim for under 60 characters. Leave empty for the default." },
      { name: "seoDescription", label: "Search description", type: "textarea", help: "Aim for 120–160 characters. Leave empty to use the strapline." },
    ],
  },
];
