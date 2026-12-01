import { getSettings } from "@/lib/admin/data";
import { SettingsForm } from "@/components/admin/SettingsForm";

export const metadata = { title: "Site settings" };

export default async function SettingsPage() {
  const settings = await getSettings();
  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl font-extrabold text-white">Site settings</h1>
      <p className="mt-2 mb-8 text-text-3">Text and images used across the home page.</p>
      <SettingsForm initial={settings} />
    </div>
  );
}
