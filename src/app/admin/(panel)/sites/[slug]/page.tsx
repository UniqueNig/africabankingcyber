import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { REGION_PAGES } from "@/lib/admin/collections";
import { getRegionalSiteForAdmin } from "@/lib/admin/data";
import type { RegionSlug } from "@/lib/types";
import { RegionalSiteForm } from "@/components/admin/SettingsForm";

type Props = { params: Promise<{ slug: string }> };

const pageFor = (slug: string) => REGION_PAGES.find((p) => p.slug === slug);

export async function generateMetadata({ params }: Props) {
  const page = pageFor((await params).slug);
  return { title: page ? `${page.label} website` : "Event website" };
}

export default async function RegionalSiteAdminPage({ params }: Props) {
  const { slug } = await params;
  const page = pageFor(slug);
  if (!page) notFound();
  const site = await getRegionalSiteForAdmin(page.slug as RegionSlug);

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl font-extrabold text-white">{page.label} website</h1>
      <p className="mt-2 text-text-3">
        The event brief shown at the top of{" "}
        <Link href={`/${slug}`} target="_blank" className="inline-flex items-center gap-1 text-cyber-2 underline-offset-4 hover:underline">
          /{slug} <ExternalLink className="size-3.5" />
        </Link>
        . Below it, the page repeats the main site&apos;s partners, media partners, pictures, videos, testimonials and footer.
      </p>
      <p className={`mt-4 mb-8 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${site.published ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-500/15 text-amber-200"}`}>
        {site.published ? "Live on the website" : "Hidden: turn on “Show this page on the website” to publish"}
      </p>
      <RegionalSiteForm key={slug} initial={site} />
    </div>
  );
}
