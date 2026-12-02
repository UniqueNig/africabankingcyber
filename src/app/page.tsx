import type { Metadata } from "next";
import { getSiteContent } from "@/lib/content";
import { SITE, partnerMailto } from "@/lib/site";
import { StructuredData } from "@/components/site/StructuredData";
import { About } from "@/components/site/About";
import { Advisors } from "@/components/site/Advisors";
import { Events } from "@/components/site/Events";
import { Footer } from "@/components/site/Footer";
import { Gallery } from "@/components/site/Gallery";
import { Header, type NavItem } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { MediaPartners, PastPartners } from "@/components/site/Partners";
import { Testimonials } from "@/components/site/Testimonials";
import { Videos } from "@/components/site/Videos";
import { VideoModalProvider } from "@/components/ui/VideoModal";
import { BackToTop } from "@/components/ui/BackToTop";

// Re-read content from MongoDB at most every 5 minutes.
export const revalidate = 300;

/** Title/description from Dashboard > Site settings > SEO, falling back to the defaults. */
export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getSiteContent();
  const title = settings.seoTitle || SITE.name;
  const description = settings.seoDescription || SITE.description;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "/" },
    // openGraph/twitter replace the layout's objects, so repeat the shared fields.
    openGraph: { type: "website", siteName: SITE.name, locale: SITE.locale, url: "/", title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function HomePage() {
  const c = await getSiteContent();

  // Header order follows the brief: About, the four events, Gallery.
  const nav: NavItem[] = [
    { label: "About the Summit", href: "#about" },
    ...c.events.map((e) => ({
      label: e.navLabel,
      href: e.websiteUrl ?? "#events",
      external: e.websiteUrl?.startsWith("http"),
    })),
    { label: "Gallery", href: "#gallery" },
  ];

  const cities = [...new Set(c.events.map((e) => e.city))];

  return (
    <VideoModalProvider>
      <StructuredData content={c} />
      <Header items={nav} />
      <main>
        <Hero
          title={c.settings.heroTitle}
          subtitle={c.settings.heroSubtitle}
          images={c.settings.heroImages}
          eyebrow={cities}
          primary={{ label: "Explore Our Events", href: "#events" }}
          secondary={{ label: "Partner With Us", href: partnerMailto(c.settings.contactEmail) }}
        />
        <About
          title={c.settings.aboutTitle}
          paragraphs={c.settings.aboutParagraphs}
          image={c.settings.aboutImage}
          regions={c.events.map((e) => e.navLabel)}
        />
        <Events events={c.events} background={c.settings.eventsBg} />
        <Advisors advisors={c.advisors} />
        <PastPartners partners={c.partners} background={c.settings.partnersBg} />
        <MediaPartners partners={c.mediaPartners} />
        <Gallery images={c.gallery} />
        <Videos videos={c.videos} />
        <Testimonials items={c.testimonials} background={c.settings.testimonialsBg} />
      </main>
      <Footer settings={c.settings} />
      <BackToTop />
    </VideoModalProvider>
  );
}
