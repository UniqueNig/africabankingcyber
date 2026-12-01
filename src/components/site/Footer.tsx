import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

export function Footer({ settings }: { settings: SiteSettings }) {
  const tel = settings.contactPhone.replace(/[^\d+]/g, "");
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-rule bg-ink-0 pt-20 pb-8">
      <div className="bg-cyber-grid absolute inset-0 opacity-30" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyber to-transparent" />

      <div className="container-site relative grid gap-12 md:grid-cols-3 md:gap-8">
        {/* Event logo */}
        <div className="flex flex-col items-center md:items-start">
          <span className="rounded-2xl bg-white p-3">
            <Image src="/brand/logo-main.webp" alt="Africa Banking Cyber-AI & Resilience Summit" width={764} height={400} className="h-24 w-auto" />
          </span>
        </div>

        {/* Organizer */}
        <div className="flex flex-col items-center text-center">
          <h2 className="font-tech text-xs font-semibold tracking-[0.25em] text-cyber-2 uppercase">Organized By</h2>
          {settings.organizerLogo ? (
            <span className="mt-5 rounded-2xl bg-white p-3">
              <Image src={settings.organizerLogo} alt={settings.organizerName} width={240} height={96} className="h-16 w-auto" />
            </span>
          ) : (
            <p className="mt-5 font-display text-2xl font-black tracking-wide text-white">{settings.organizerName}</p>
          )}
        </div>

        {/* Contact */}
        <div className="flex flex-col items-center text-center md:items-end md:text-right">
          <h2 className="font-display text-xl font-extrabold text-white">Get in Touch</h2>
          <p className="mt-2 text-sm text-text-3">For Speaking and Partnership Inquiries</p>
          <ul className="mt-5 space-y-3">
            <li>
              <a href={`mailto:${settings.contactEmail}`} className="group inline-flex items-center gap-3 text-text-2 transition hover:text-white">
                <span className="grid size-9 place-items-center rounded-lg border border-rule-2 text-cyber transition group-hover:bg-cyber group-hover:text-white">
                  <Mail className="size-4" />
                </span>
                {settings.contactEmail}
              </a>
            </li>
            <li>
              <a href={`tel:${tel}`} className="group inline-flex items-center gap-3 text-text-2 transition hover:text-white">
                <span className="grid size-9 place-items-center rounded-lg border border-rule-2 text-cyber transition group-hover:bg-cyber group-hover:text-white">
                  <Phone className="size-4" />
                </span>
                {settings.contactPhone}
              </a>
            </li>
          </ul>
          {settings.socials.length > 0 && (
            <ul className="mt-5 flex gap-4 text-sm">
              {settings.socials.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-text-3 transition hover:text-cyber">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="container-site relative mt-16 border-t border-rule pt-6 text-center text-xs text-text-3">
        © {new Date().getFullYear()} {settings.organizerName}. All rights reserved.
      </div>
    </footer>
  );
}
