import Link from "next/link";
import { AlertTriangle, ArrowRight, Globe, Settings } from "lucide-react";
import { COLLECTIONS, REGION_PAGES } from "@/lib/admin/collections";
import { countItems, getRegionalSiteForAdmin } from "@/lib/admin/data";
import type { RegionSlug } from "@/lib/types";

export const metadata = { title: "Overview" };

export default async function AdminOverview() {
  const [counts, regions] = await Promise.all([
    Promise.all(COLLECTIONS.map((c) => countItems(c))),
    Promise.all(REGION_PAGES.map((p) => getRegionalSiteForAdmin(p.slug as RegionSlug))),
  ]);
  const uploadsReady = Boolean(
    process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET,
  );

  return (
    <div className="max-w-5xl">
      <h1 className="font-display text-3xl font-extrabold text-white">Overview</h1>
      <p className="mt-2 text-text-3">Changes appear on the website within a few seconds of saving.</p>

      {!uploadsReady && (
        <div className="mt-6 flex gap-3 rounded-xl border border-amber-400/30 bg-amber-950/40 p-4 text-sm text-amber-100">
          <AlertTriangle className="size-5 shrink-0 text-amber-400" />
          <p>
            Image uploads are off until the Cloudinary keys are added (<code>CLOUDINARY_CLOUD_NAME</code>,{" "}
            <code>CLOUDINARY_API_KEY</code>, <code>CLOUDINARY_API_SECRET</code>). Everything else works.
          </p>
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link href="/admin/settings" className="group rounded-2xl panel p-5 transition hover:border-cyber/60">
          <Settings className="size-6 text-cyber" />
          <p className="mt-4 font-display text-lg font-bold text-white">Site settings</p>
          <p className="mt-1 text-sm text-text-3">Hero, About the Summit, footer & contact</p>
        </Link>
        {REGION_PAGES.map((p, i) => (
          <Link key={p.slug} href={`/admin/sites/${p.slug}`} className="group rounded-2xl panel p-5 transition hover:border-cyber/60">
            <Globe className="size-6 text-cyber" />
            <p className="mt-4 flex items-center gap-2 font-display text-lg font-bold text-white">
              {p.label} website
              <ArrowRight className="size-4 text-cyber opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
            </p>
            <p className="mt-1 text-sm text-text-3">
              /{p.slug} · {regions[i].published ? <span className="text-emerald-300">live</span> : <span className="text-amber-200">hidden</span>}
            </p>
          </Link>
        ))}
        {COLLECTIONS.map((c, i) => (
          <Link key={c.key} href={`/admin/${c.key}`} className="group rounded-2xl panel p-5 transition hover:border-cyber/60">
            <p className="font-tech text-3xl font-bold text-white">{counts[i]}</p>
            <p className="mt-2 flex items-center gap-2 font-display text-lg font-bold text-white">
              {c.label}
              <ArrowRight className="size-4 text-cyber opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
            </p>
            <p className="mt-1 line-clamp-2 text-sm text-text-3">{c.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
