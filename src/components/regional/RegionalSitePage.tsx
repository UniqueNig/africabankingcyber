import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRegionalSite, getSiteContent } from "@/lib/content";
import { defaultContent } from "@/lib/defaults";
import { SITE, absoluteUrl, partnerMailto, siteUrl, type BrandLogo } from "@/lib/site";
import type { RegionSlug, RegionalSite, SiteContent, SummitEvent } from "@/lib/types";
import { Footer } from "../site/Footer";
import { Gallery } from "../site/Gallery";
import { Header, type NavItem } from "../site/Header";
import { Hero } from "../site/Hero";
import { MediaPartners, PastPartners } from "../site/Partners";
import { Testimonials } from "../site/Testimonials";
import { Videos } from "../site/Videos";
import { BackToTop } from "../ui/BackToTop";
import { VideoModalProvider } from "../ui/VideoModal";
import { PastEvents } from "./PastEvents";
import {
  ContactBand,
  EventNumbers,
  FocusAreas,
  KeyTopics,
  MarketDrivers,
  Overview,
  Reasons,
  WhatToExpect,
  WhoShouldAttend,
  WhoShouldSponsor,
} from "./sections";

/** The event card with the same slug supplies the date, city and venue. */
function eventFor(slug: RegionSlug, content: SiteContent): SummitEvent {
  return (
    content.events.find((e) => e.slug === slug) ??
    defaultContent.events.find((e) => e.slug === slug) ??
    defaultContent.events[0]
  );
}

const placeOf = (e: SummitEvent) => [e.venue, e.city, e.country].filter(Boolean).join(", ");

function seoFor(site: RegionalSite, event: SummitEvent) {
  const title = site.seoTitle || `${SITE.name} — ${event.navLabel} (${site.edition})`;
  const description =
    site.seoDescription ||
    [site.strapline, `${event.dateLabel ?? "Date to be announced"}, ${placeOf(event)}.`].filter(Boolean).join(" — ");
  return { title, description };
}

export async function regionalMetadata(slug: RegionSlug): Promise<Metadata> {
  const [content, site] = await Promise.all([getSiteContent(), getRegionalSite(slug)]);
  if (!site.published) return { robots: { index: false } };
  const { title, description } = seoFor(site, eventFor(slug, content));
  const url = `/${slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: SITE.name, locale: SITE.locale, url, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** One regional website: its brief on top, then the shared sections (partners → footer). */
export async function RegionalSitePage({ slug }: { slug: RegionSlug }) {
  const [c, site] = await Promise.all([getSiteContent(), getRegionalSite(slug)]);
  if (!site.published) notFound();

  const event = eventFor(slug, c);
  const date = event.dateLabel ?? "Date to be announced";
  const place = placeOf(event);
  const mailto = partnerMailto(c.settings.contactEmail, `${event.navLabel} (${site.edition})`);
  const logo: BrandLogo = { src: site.tileLogo, width: 910, height: 400, alt: `${SITE.name} — ${site.edition}` };

  const nav: NavItem[] = [
    { label: "Overview", href: "#overview" },
    { label: "Focus Areas", href: "#focus-areas" },
    { label: "Who Should Attend", href: "#who-should-attend" },
    { label: "Sponsor", href: "#sponsor" },
    { label: "Contact", href: "#contact-us" },
    { label: "Main Site", href: "/", back: true },
  ];

  return (
    <VideoModalProvider>
      <RegionalStructuredData site={site} event={event} content={c} />
      <Header items={nav} logo={logo} homeHref={`/${slug}`} />
      <main>
        <Hero
          title={SITE.name}
          subtitle={site.strapline}
          images={site.heroImages}
          eyebrow={[event.navLabel, `${site.edition} Edition`]}
          date={date}
          place={place}
          primary={{ label: "Partner With Us", href: mailto }}
          secondary={{ label: "Event Overview", href: "#overview" }}
          emblemLogo={site.logo}
          scrollTo={{ href: "#overview", label: "Scroll to the event overview" }}
        />

        {/* The event brief, in the brief's order */}
        <Overview
          title={site.overviewTitle}
          paragraphs={site.overviewParagraphs}
          image={site.overviewImage}
          region={event.navLabel}
          edition={site.edition}
        />
        <FocusAreas
          title={site.focusTitle}
          items={site.focusAreas}
          closingTitle={site.focusClosingTitle}
          closingText={site.focusClosingText}
        />
        <MarketDrivers title={site.driversTitle} items={site.drivers} background={c.settings.eventsBg} />
        <EventNumbers title={site.numbersTitle} stats={site.numbers} background={site.numbersImage} />
        <KeyTopics title={site.topicsTitle} topics={site.topics} />
        <WhatToExpect title={site.expectTitle} items={site.expect} />
        <WhoShouldAttend
          title={site.attendTitle}
          organisations={site.attendOrganisations}
          designations={site.attendDesignations}
          image={site.attendImage}
        />
        <PastEvents title={site.pastTitle} eventName={site.pastEventName} images={site.pastImages} videos={site.pastVideos} />
        <WhoShouldSponsor title={site.sponsorTitle} intro={site.sponsorIntro} categories={site.sponsorCategories} />
        <Reasons title={site.reasonsTitle} items={site.reasons} background={site.heroImages[0] ?? c.settings.eventsBg} />
        <ContactBand
          title={site.contactTitle}
          intro={site.contactIntro}
          email={c.settings.contactEmail}
          phone={c.settings.contactPhone}
          mailto={mailto}
        />

        {/* Shared with the main site, from Past Event Partners down */}
        <PastPartners partners={c.partners} background={c.settings.partnersBg} />
        <MediaPartners partners={c.mediaPartners} />
        <Gallery images={c.gallery} />
        <Videos videos={c.videos} />
        <Testimonials items={c.testimonials} background={c.settings.testimonialsBg} />
      </main>
      <Footer settings={c.settings} logo={logo} />
      <BackToTop />
    </VideoModalProvider>
  );
}

/** schema.org Event for Google, once the event card has a start date. */
function RegionalStructuredData({ site, event, content }: { site: RegionalSite; event: SummitEvent; content: SiteContent }) {
  const home = siteUrl().toString();
  const url = absoluteUrl(`/${site.slug}`);
  const { title, description } = seoFor(site, event);
  const data = {
    "@context": "https://schema.org",
    "@type": "Event",
    "@id": `${url}#event`,
    name: `${SITE.name} — ${site.edition}`,
    url,
    description,
    image: [absoluteUrl(`/${site.slug}/opengraph-image`), absoluteUrl(site.heroImages[0] ?? event.image)],
    location: {
      "@type": "Place",
      name: event.venue ?? `${event.city}, ${event.country}`,
      address: { "@type": "PostalAddress", addressLocality: event.city, addressCountry: event.country },
    },
    ...(event.startDate
      ? {
          startDate: event.startDate,
          ...(event.endDate && event.endDate >= event.startDate ? { endDate: event.endDate } : {}),
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        }
      : {}),
    organizer: {
      "@type": "Organization",
      name: content.settings.organizerName,
      url: home,
      email: content.settings.contactEmail,
    },
    superEvent: { "@type": "EventSeries", "@id": `${home}#series`, name: SITE.name },
    alternateName: title,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
