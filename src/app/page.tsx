import { getSiteContent } from "@/lib/content";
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
      <Header items={nav} />
      <main>
        <Hero
          title={c.settings.heroTitle}
          subtitle={c.settings.heroSubtitle}
          images={c.settings.heroImages}
          cities={cities}
          contactEmail={c.settings.contactEmail}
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
