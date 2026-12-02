import { ogSize } from "@/lib/og-image";
import { regionalOgAlt, renderRegionalOgImage } from "@/lib/regional-og";

export const alt = regionalOgAlt("South Africa");
export const size = ogSize;
export const contentType = "image/png";
export const revalidate = 3600;

export default function OpenGraphImage() {
  return renderRegionalOgImage("south-africa");
}
