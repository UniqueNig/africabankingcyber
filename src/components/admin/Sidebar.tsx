"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { logout } from "@/app/admin/actions";

type Props = { nav: { href: string; label: string }[]; userName: string; userEmail: string };

export function Sidebar({ nav, userName, userEmail }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile top bar */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 lg:hidden">
        <span className="font-display font-bold text-white">Content dashboard</span>
        <button type="button" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} className="grid size-10 place-items-center rounded-lg border border-white/10 text-white">
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <aside
        className={`${open ? "block" : "hidden"} border-b border-white/10 bg-ink-0 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:border-r lg:border-b-0`}
      >
        <div className="hidden p-5 lg:block">
          <span className="inline-block rounded-lg bg-white px-2 py-1.5">
            <Image src="/brand/logo-main.webp" alt="Africa Banking Cyber-AI & Resilience Summit" width={764} height={400} className="h-10 w-auto" />
          </span>
          <p className="mt-3 font-tech text-[11px] tracking-[0.2em] text-cyber-2 uppercase">Content dashboard</p>
        </div>

        <nav aria-label="Dashboard" className="flex-1 overflow-y-auto px-3 py-2">
          <ul className="space-y-0.5">
            {nav.map((item) => {
              const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-2 text-sm font-medium transition ${
                      active ? "bg-cyber/15 text-white ring-1 ring-cyber/40" : "text-text-2 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-3 border-t border-white/10 p-4">
          <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-text-2 hover:text-white">
            <ExternalLink className="size-4" /> View website
          </a>
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{userName}</p>
              <p className="truncate text-xs text-text-3">{userEmail}</p>
            </div>
            <form action={logout}>
              <button type="submit" aria-label="Sign out" title="Sign out" className="grid size-9 place-items-center rounded-lg text-text-3 hover:bg-white/5 hover:text-red-300">
                <LogOut className="size-4" />
              </button>
            </form>
          </div>
        </div>
      </aside>
    </>
  );
}
