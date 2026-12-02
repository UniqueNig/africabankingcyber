import type { SiteContent } from "@/lib/types";
import { SITE, absoluteUrl, siteUrl } from "@/lib/site";

/**
 * schema.org JSON-LD for Google: the organiser, the website, and the summit
 * series. An event is listed as a full Event once it has a start date
 * (Google needs one); until then it appears by name in the series only.
 */
export function StructuredData({ content }: { content: SiteContent }) {
  const { settings, events } = content;
  const home = siteUrl().toString();
  const orgId = `${home}#organizer`;

  const socials = [settings.linkedinUrl, settings.xUrl, settings.instagramUrl].filter(Boolean) as string[];

  const organizer = {
    "@type": "Organization",
    "@id": orgId,
    name: settings.organizerName,
    url: home,
    email: settings.contactEmail,
    telephone: settings.contactPhone,
    logo: absoluteUrl(settings.organizerLogo ?? "/icons/icon-512.png"),
    ...(socials.length ? { sameAs: socials } : {}),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Speaking and partnership inquiries",
      email: settings.contactEmail,
      telephone: settings.contactPhone,
    },
  };

  const subEvents = events.map((e) => {
    const base = {
      "@type": "Event",
      name: e.title,
      url: e.websiteUrl ?? `${home}#events`,
      image: [absoluteUrl(e.image)],
      location: {
        "@type": "Place",
        name: e.venue ?? `${e.city}, ${e.country}`,
        address: { "@type": "PostalAddress", addressLocality: e.city, addressCountry: e.country },
      },
    };
    if (!e.startDate) return base;
    return {
      ...base,
      startDate: e.startDate,
      ...(e.endDate && e.endDate >= e.startDate ? { endDate: e.endDate } : {}),
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      description: `${e.title} in ${e.city}, ${e.country}: banking, cybersecurity and AI leaders on cyber resilience in Africa's financial sector.`,
      organizer: { "@id": orgId },
    };
  });

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      organizer,
      {
        "@type": "WebSite",
        "@id": `${home}#website`,
        url: home,
        name: SITE.name,
        description: settings.seoDescription || SITE.description,
        inLanguage: "en",
        publisher: { "@id": orgId },
      },
      {
        "@type": "EventSeries",
        "@id": `${home}#series`,
        name: SITE.name,
        url: home,
        description: settings.seoDescription || SITE.description,
        image: [absoluteUrl("/opengraph-image")],
        organizer: { "@id": orgId },
        subEvent: subEvents,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can't close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
