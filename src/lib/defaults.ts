import type { SiteContent } from "./types";

/**
 * Starter content. The site renders this when MONGODB_URI is not set, and
 * `npm run seed` copies it into MongoDB. Items marked TODO are waiting on
 * the client.
 */
export const defaultContent: SiteContent = {
  settings: {
    heroTitle: "Africa Banking Cyber-AI & Resilience Summit",
    // TODO(client): confirm tagline
    heroSubtitle:
      "Bringing together Africa's banking, security and technology leaders to secure the continent's financial future in the age of AI.",
    // Generic themed images supplied by the client (not event photos).
    heroImages: ["/backgrounds/soc-video-wall.webp"],
    aboutTitle: "About the Summit",
    // TODO(client): replace with the approved "About the Summit" text
    aboutParagraphs: [
      "The Africa Banking Cyber-AI & Resilience Summit is a regional series convening chief information security officers, risk leaders, regulators and technology partners from across the continent's financial sector.",
      "Each edition — in West, South and East Africa — focuses on the practical realities of defending banks and fintechs: AI-driven threats and defences, operational resilience, regulatory compliance and the talent needed to secure Africa's digital economy.",
    ],
    aboutImage: "/gallery/event-05.webp",
    eventsBg: "/backgrounds/soc-command-room.webp",
    partnersBg: "/gallery/event-15.webp",
    testimonialsBg: "/gallery/event-02.webp",
    contactEmail: "partnerships@olak-events.com",
    contactPhone: "+234 906 812 8517",
    organizerName: "OLAK Events Group",
    organizerLogo: undefined, // TODO(client): OLAK logo
    // TODO(client): social links. Icons show unlinked until these are set.
    linkedinUrl: undefined,
    xUrl: undefined,
    instagramUrl: undefined,
  },

  // TODO(client): dates, venues and website links for each event
  events: [
    {
      slug: "west-africa",
      title: "Africa Banking Cyber-AI & Resilience Summit West Africa",
      navLabel: "West Africa",
      city: "Lagos",
      country: "Nigeria",
      dateLabel: "20–21 July 2027",
      startDate: "2027-07-20",
      endDate: "2027-07-21",
      websiteUrl: "/west-africa",
      image: "/gallery/event-04.webp",
      logo: "/brand/logo-nigeria.webp",
      order: 1,
    },
    {
      slug: "south-africa",
      title: "Africa Banking Cyber-AI & Resilience Summit South Africa",
      navLabel: "South Africa",
      city: "Johannesburg",
      country: "South Africa",
      image: "/gallery/event-03.webp",
      logo: "/brand/logo-south-africa.webp",
      order: 2,
    },
    {
      slug: "east-africa",
      title: "Africa Banking Cyber-AI & Resilience Summit East Africa",
      navLabel: "East Africa",
      city: "Nairobi",
      country: "Kenya",
      image: "/gallery/event-13.webp",
      logo: "/brand/logo-kenya.webp",
      order: 3,
    },
    {
      slug: "ai-forum-nigeria",
      title: "3rd AI Forum Nigeria",
      navLabel: "AI Forum Nigeria",
      city: "Lagos",
      country: "Nigeria",
      image: "/gallery/event-01.webp",
      order: 4,
    },
  ],

  advisors: [], // TODO(client): advisor photos and details

  partners: [
    ["CAST", "cast"],
    ["Citidata", "citdta"],
    ["Cognit DX", "cognit-dx"],
    ["Fasyl", "fasyl"],
    ["Foresight Group", "future-foresight"],
    ["Galaxy Backbone", "gbb"],
    ["INQ", "inq"],
    ["Kregence", "kregence"],
    ["Microsoft", "microsoft"],
    ["Rack Centre", "rack-centre"],
    ["Speedvibe Infotech Hub", "speedvibe"],
    ["Stratagem", "stratagem"],
    ["TigerLogic", "tigerlogic"],
    ["UniCloud Africa", "unicloud"],
    ["Vert Idée", "vert-idee"],
    ["Zoho", "zoho"],
  ].map(([name, file], i) => ({
    name,
    logo: `/partners/${file}.webp`,
    category: "past" as const,
    order: i + 1,
  })),

  mediaPartners: [
    ["AI PressRoom", "ai-pressroom"],
    ["GoGetGPT", "gogetgpt"],
    ["IT Pulse", "it-pulse"],
    ["Ravenews Online", "ravenews-online"],
    ["StartupNews.fyi", "startup-news"],
    ["TechGyant", "techgyant"],
    ["TechX", "techx"],
    ["Times of AI", "times-of-ai"],
  ].map(([name, file], i) => ({
    name,
    logo: `/media/${file}.webp`,
    category: "media" as const,
    order: i + 1,
  })),

  gallery: Array.from({ length: 19 }, (_, i) => ({
    src: `/gallery/event-${String(i + 1).padStart(2, "0")}.webp`,
    alt: `Highlights from a past OLAK Events summit, photo ${i + 1}`,
    order: i + 1,
  })),

  videos: [
    {
      youtubeId: "heEN8dzOpMY",
      kind: "highlight",
      title: "The AI Forum Nigeria — Event Highlights",
      label: "Highlights",
      order: 1,
    },
    {
      youtubeId: "VpMSv1F0D1o",
      kind: "highlight",
      title: "Obafemi Banigbe, CEO, T2mobile Nigeria",
      label: "Key Takeaways",
      order: 2,
    },
    {
      youtubeId: "As81mBeGjS8",
      kind: "highlight",
      title: "Harrison Nnaji, CISO, First Bank of Nigeria",
      label: "Key Takeaways",
      order: 3,
    },
    {
      youtubeId: "jj2lKqmJ-Kk",
      kind: "highlight",
      title: "Kehinde Ogundare, Country Manager, Zoho Corporation Nigeria",
      label: "Key Takeaways",
      order: 4,
    },
  ],

  // qRsendxlpSk from the brief is unavailable on YouTube and is left out.
  testimonials: [
    {
      youtubeId: "VpMSv1F0D1o",
      kind: "testimonial",
      title: "Key takeaways from The AI Forum Nigeria",
      label: "The AI Forum Nigeria",
      person: "Obafemi Banigbe",
      role: "CEO, T2mobile Nigeria",
      order: 1,
    },
    {
      youtubeId: "jj2lKqmJ-Kk",
      kind: "testimonial",
      title: "Key takeaways from The AI Forum Nigeria",
      label: "The AI Forum Nigeria",
      person: "Kehinde Ogundare",
      role: "Country Manager, Zoho Corporation Nigeria",
      order: 2,
    },
    {
      youtubeId: "As81mBeGjS8",
      kind: "testimonial",
      title: "Key takeaways from The AI Forum Nigeria",
      label: "The AI Forum Nigeria",
      person: "Harrison Nnaji",
      role: "Chief Information Security Officer, First Bank of Nigeria",
      order: 3,
    },
    {
      youtubeId: "kHkTuxyVSXM",
      kind: "testimonial",
      title: "Key takeaways from The AI Forum Nigeria",
      label: "The AI Forum Nigeria",
      person: "Martin Igwe",
      role: "Chief Information Security Officer, Globus Bank",
      order: 4,
    },
  ],
};
