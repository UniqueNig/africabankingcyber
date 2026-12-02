import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { SITE, siteUrl } from "@/lib/site";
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

// Defaults for every page. The home page refines title/description from
// Dashboard > Site settings > SEO. Icons and the share image come from the
// file conventions in this folder (favicon.ico, icon.png, apple-icon.png,
// opengraph-image.tsx, twitter-image.tsx) and manifest.ts.
export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: SITE.name, template: `%s | ${SITE.shortName}` },
  description: SITE.description,
  applicationName: SITE.shortName,
  keywords: SITE.keywords,
  authors: [{ name: "OLAK Events Group" }],
  creator: "OLAK Events Group",
  publisher: "OLAK Events Group",
  category: "Business",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    url: "/",
    title: SITE.name,
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", title: SITE.name, description: SITE.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${tech.variable}`}>
      <body className="min-h-dvh overflow-x-hidden">{children}</body>
    </html>
  );
}
