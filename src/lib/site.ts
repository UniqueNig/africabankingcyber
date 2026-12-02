/** Site-wide identity used by metadata, robots, sitemap and structured data. */
export const SITE = {
  name: "Africa Banking Cyber-AI & Resilience Summit",
  shortName: "Africa Banking Cyber-AI Summit",
  description:
    "The Africa Banking Cyber-AI & Resilience Summit series brings together banking, cybersecurity, AI and risk leaders in Lagos, Johannesburg and Nairobi. Organised by OLAK Events.",
  keywords: [
    "Africa Banking Cyber-AI & Resilience Summit",
    "banking cybersecurity conference",
    "cybersecurity summit Africa",
    "AI in banking Africa",
    "financial services resilience",
    "CISO conference Nigeria",
    "fintech security Africa",
    "cyber resilience summit Lagos",
    "Johannesburg cybersecurity summit",
    "Nairobi banking summit",
    "AI Forum Nigeria",
    "OLAK Events",
  ],
  locale: "en_NG",
  themeColor: "#070b18",
};

/**
 * Absolute site URL. Accepts NEXT_PUBLIC_SITE_URL with or without https://;
 * on Vercel falls back to the project's production domain.
 */
export function siteUrl(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.VERCEL_PROJECT_PRODUCTION_URL || "localhost:3000";
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `${raw.startsWith("localhost") ? "http" : "https"}://${raw}`;
  try {
    return new URL(withProtocol);
  } catch {
    return new URL("http://localhost:3000");
  }
}

/** Turn a site path ("/gallery/x.webp") into an absolute URL; leaves full URLs alone. */
export function absoluteUrl(pathOrUrl: string) {
  return new URL(pathOrUrl, siteUrl()).toString();
}

/** Pre-filled email link for the "Partner With Us" buttons. */
export function partnerMailto(email: string, about?: string) {
  const subject = `Speaking / Partnership Inquiry${about ? ` – ${about}` : ""}`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

export type BrandLogo = { src: string; width: number; height: number; alt: string };

/** Event logo on a white tile (header and footer). */
export const MAIN_LOGO: BrandLogo = {
  src: "/brand/logo-main.webp",
  width: 764,
  height: 400,
  alt: SITE.name,
};
