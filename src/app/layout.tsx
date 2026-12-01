import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import "./globals.css";

const display = Red_Hat_Display({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800", "900"],
  variable: "--font-red-hat-display",
});
const text = Red_Hat_Text({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-red-hat-text",
});
const tech = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-chakra-petch",
});

const title = "Africa Banking Cyber-AI & Resilience Summit";
const description =
  "A regional summit series in Lagos, Johannesburg and Nairobi for Africa's banking, cybersecurity, AI and resilience leaders. Organised by OLAK Events.";

/**
 * Base URL for social share links. Accepts "example.com" or "https://example.com";
 * on Vercel falls back to the project's production domain.
 */
function siteUrl() {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    "localhost:3000";
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `${raw.startsWith("localhost") ? "http" : "https"}://${raw}`;
  try {
    return new URL(withProtocol);
  } catch {
    return new URL("http://localhost:3000");
  }
}

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: title, template: `%s | ${title}` },
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/brand/logo-main.webp", width: 1045, height: 536, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#070b18",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${tech.variable}`}>
      <body className="min-h-dvh overflow-x-hidden">{children}</body>
    </html>
  );
}
