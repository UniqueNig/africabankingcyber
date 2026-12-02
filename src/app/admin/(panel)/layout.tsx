import { verifySession } from "@/lib/auth/dal";
import { COLLECTIONS, REGION_PAGES } from "@/lib/admin/collections";
import { Sidebar } from "@/components/admin/Sidebar";
import { ToastProvider } from "@/components/admin/Toast";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await verifySession();
  const nav = [
    { href: "/admin", label: "Overview" },
    { href: "/admin/settings", label: "Site settings" },
    ...REGION_PAGES.map((p) => ({ href: `/admin/sites/${p.slug}`, label: `${p.label} website` })),
    ...COLLECTIONS.map((c) => ({ href: `/admin/${c.key}`, label: c.label })),
  ];

  return (
    <ToastProvider>
      <div className="lg:grid lg:min-h-dvh lg:grid-cols-[260px_1fr]">
        <Sidebar nav={nav} userName={user.name} userEmail={user.email} />
        <main className="min-w-0 px-5 py-8 sm:px-8 lg:px-12 lg:py-10">{children}</main>
      </div>
    </ToastProvider>
  );
}
