"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { MAIN_LOGO, type BrandLogo } from "@/lib/site";

/** `back`: a "return to the main site" link, styled apart from the section links. */
export type NavItem = { label: string; href: string; external?: boolean; back?: boolean };

export function Header({ items, logo = MAIN_LOGO, homeHref = "/" }: { items: NavItem[]; logo?: BrandLogo; homeHref?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkProps = (item: NavItem) =>
    item.external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-rule bg-ink-1/85 py-2.5 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl"
          : "border-b border-transparent py-4"
      }`}
    >
      <div className="container-site flex items-center justify-between gap-6">
        <Link href={homeHref} aria-label={`${logo.alt} — home`} className="shrink-0">
          <span className="block rounded-xl bg-white px-2.5 py-1.5 shadow-[0_0_30px_-8px_rgb(40_161_239/0.7)] transition hover:shadow-[0_0_36px_-4px_rgb(40_161_239/0.9)]">
            <Image
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              preload
              className={`w-auto transition-all duration-500 ${scrolled ? "h-10" : "h-12 lg:h-14"}`}
            />
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  {...linkProps(item)}
                  className={
                    item.back
                      ? "ml-3 inline-flex items-center gap-2 rounded-full border border-rule-2 px-4 py-2 font-display text-sm font-semibold text-text-2 transition hover:border-cyber hover:text-white"
                      : "group relative block px-3.5 py-2 font-display text-[15px] font-semibold text-text-2 transition-colors hover:text-white"
                  }
                >
                  {item.back && <ArrowLeft className="size-4" />}
                  {item.label}
                  <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-linear-to-r from-cyber to-teal transition-transform duration-500 ease-cyber group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-lg border border-rule-2 text-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
    </header>

      {/*
        Mobile menu. Kept outside <header>: the header's backdrop-blur makes it the
        containing block for fixed children, which clipped the menu's background.
      */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 overflow-y-auto bg-ink-0 pt-24 pb-10 transition-all duration-500 ease-cyber lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(600px 500px at 90% 10%, rgb(8 56 159 / 0.45), transparent 70%)" }} />
        <div aria-hidden className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-70" />
        <ul className="container-site relative flex flex-col gap-1 pt-4">
          {items.map((item, i) => (
            <li
              key={item.label}
              className={`transition-all duration-500 ease-cyber ${open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"}`}
              style={{ transitionDelay: open ? `${i * 50}ms` : "0ms" }}
            >
              <a
                href={item.href}
                {...linkProps(item)}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-rule py-4 font-display text-xl font-bold text-white"
              >
                <span className="flex items-center gap-3">
                  {item.back && <ArrowLeft className="size-5 text-cyber" />}
                  {item.label}
                </span>
                <span className="font-tech text-xs text-cyber">{String(i + 1).padStart(2, "0")}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
