import { RegionalSitePage, regionalMetadata } from "@/components/regional/RegionalSitePage";

// South Africa event website. Content: Dashboard → Event websites → South Africa.
// Re-read from MongoDB at most every 5 minutes (saving in the dashboard refreshes it at once).
export const revalidate = 300;

export function generateMetadata() {
  return regionalMetadata("south-africa");
}

export default function Page() {
  return <RegionalSitePage slug="south-africa" />;
}
