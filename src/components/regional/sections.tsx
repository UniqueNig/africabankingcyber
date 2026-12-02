import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UserCheck,
  Zap,
} from "lucide-react";
import type { ItemGroup, Stat, TitledText } from "@/lib/types";
import { Reveal } from "../ui/Reveal";
import { OrbitRings, SectionBackdrop } from "../ui/SectionBackdrop";
import { SectionHeading } from "../ui/SectionHeading";
import { CountUp } from "./CountUp";

const pad = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ */
/* Event Overview                                                      */
/* ------------------------------------------------------------------ */

type OverviewProps = {
  title: string;
  paragraphs: string[];
  logo: { src: string; width: number; height: number; alt: string };
  region: string;
  edition: string;
  date: string;
  place: string;
};

export function Overview({ title, paragraphs, logo, region, edition, date, place }: OverviewProps) {
  if (paragraphs.length === 0) return null;
  return (
    <section id="overview" aria-labelledby="overview-title" className="relative isolate overflow-hidden py-24 lg:py-32">
      <SectionBackdrop variant="base" glow="right" grid />
      <div className="container-site relative grid items-start gap-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <SectionHeading id="overview-title" kicker={`${region} · ${edition}`} title={title} align="left" />
          <div className="mt-6 space-y-5 text-base leading-relaxed text-text-2 sm:text-lg">
            {paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.05 + i * 0.06}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Event fact card */}
        <Reveal delay={0.15} className="relative lg:sticky lg:top-28">
          <OrbitRings className="absolute top-1/2 left-1/2 -z-10 aspect-square w-[125%] -translate-x-1/2 -translate-y-1/2 opacity-70" />
          <div className="relative overflow-hidden rounded-2xl panel p-7 sm:p-8">
            <div className="absolute inset-x-0 top-0 h-px animate-scan bg-cyber/80 [animation-duration:5s]" />
            <span className="block rounded-xl bg-white p-3">
              <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className="mx-auto h-28 w-auto" />
            </span>
            <ul className="mt-7 space-y-4">
              <li className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-linear-to-br from-cyber to-royal text-white">
                  <CalendarDays className="size-5" />
                </span>
                <span>
                  <span className="block font-tech text-[11px] tracking-[0.2em] text-text-3 uppercase">Date</span>
                  <span className="font-display text-lg font-bold text-white">{date}</span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-linear-to-br from-teal to-royal text-white">
                  <MapPin className="size-5" />
                </span>
                <span>
                  <span className="block font-tech text-[11px] tracking-[0.2em] text-text-3 uppercase">Location</span>
                  <span className="font-display text-lg font-bold text-white">{place}</span>
                </span>
              </li>
            </ul>
            <a
              href="#sponsor"
              className="group mt-7 flex items-center justify-between rounded-xl border border-rule-2 px-5 py-3.5 font-display text-sm font-bold tracking-wider text-white uppercase transition hover:border-cyber hover:bg-cyber/10"
            >
              Sponsorship opportunities
              <ArrowRight className="size-4 text-cyber transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Key Strategic Focus Areas                                           */
/* ------------------------------------------------------------------ */

export function FocusAreas({
  title,
  items,
  closingTitle,
  closingText,
}: {
  title: string;
  items: TitledText[];
  closingTitle?: string;
  closingText?: string;
}) {
  if (items.length === 0) return null;
  return (
    <section id="focus-areas" aria-labelledby="focus-title" className="relative isolate overflow-hidden py-24 lg:py-32">
      <SectionBackdrop variant="alt" glow="left" grid />
      <div className="container-site relative">
        <SectionHeading id="focus-title" kicker="Focus Areas" title={title} />
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((item, i) => (
            <li key={i}>
              <Reveal delay={(i % 4) * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl panel p-6 transition duration-500 ease-cyber hover:-translate-y-1.5 hover:border-cyber/60 hover:shadow-[0_24px_60px_-24px_rgb(40_161_239/0.6)]">
                  <span className="pointer-events-none absolute -top-6 -right-2 font-tech text-7xl font-bold text-white/4 transition group-hover:text-cyber/10">
                    {pad(i + 1)}
                  </span>
                  <span className="font-tech text-sm font-semibold tracking-[0.2em] text-cyber">{pad(i + 1)}</span>
                  <h3 className="mt-3 font-display text-lg leading-snug font-extrabold text-white">{item.title}</h3>
                  {item.text && <p className="mt-3 text-sm leading-relaxed text-text-3">{item.text}</p>}
                  <span className="mt-auto block pt-5">
                    <span className="block h-0.5 w-8 bg-linear-to-r from-cyber to-teal transition-all duration-500 group-hover:w-16" />
                  </span>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        {closingTitle && (
          <Reveal delay={0.1}>
            <div className="relative mt-6 overflow-hidden rounded-2xl border border-cyber/40 bg-linear-to-r from-royal/40 via-ink-2/80 to-teal/20 p-7 sm:flex sm:items-center sm:gap-6 sm:p-8">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-cyber to-royal text-white shadow-[0_0_30px_-4px_rgb(40_161_239/0.8)]">
                <Sparkles className="size-7" />
              </span>
              <div className="mt-4 sm:mt-0">
                <h3 className="font-display text-xl font-extrabold text-white">{closingTitle}</h3>
                {closingText && <p className="mt-2 text-text-2">{closingText}</p>}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Key Market Drivers                                                  */
/* ------------------------------------------------------------------ */

export function MarketDrivers({ title, items, background }: { title: string; items: TitledText[]; background: string }) {
  if (items.length === 0) return null;
  return (
    <section id="market-drivers" aria-labelledby="drivers-title" className="relative isolate overflow-hidden py-24 lg:py-32">
      <SectionBackdrop variant="photo" image={background} veil="center" />
      <div className="container-site relative">
        <SectionHeading id="drivers-title" kicker="Why Now" title={title} />
        <ul className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item, i) => (
            <li key={i}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <article className="h-full rounded-2xl border border-white/10 bg-ink-1/70 p-6 backdrop-blur-md transition duration-500 hover:border-cyber/50">
                  <div className="flex items-start gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-cyber/40 text-cyber">
                      <Zap className="size-4" />
                    </span>
                    <h3 className="font-display text-base leading-snug font-extrabold text-white">{item.title}</h3>
                  </div>
                  {item.text && <p className="mt-4 text-sm leading-relaxed text-text-2">{item.text}</p>}
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Event in Numbers + What to Expect                                   */
/* ------------------------------------------------------------------ */

export function EventNumbers({ title, stats }: { title: string; stats: Stat[] }) {
  if (stats.length === 0) return null;
  return (
    <section id="numbers" aria-labelledby="numbers-title" className="relative isolate overflow-hidden py-24 lg:py-32">
      <SectionBackdrop variant="base" glow="right" />
      <OrbitRings className="absolute top-1/2 left-1/2 -z-10 aspect-square w-[min(110vw,900px)] -translate-x-1/2 -translate-y-1/2 opacity-60" />
      <div className="container-site relative">
        <SectionHeading id="numbers-title" kicker="At a Glance" title={title} />
        <ul className="mt-14 flex flex-wrap justify-center gap-3 sm:gap-5">
          {stats.map((s, i) => (
            <li key={i} className="w-full min-[340px]:w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.84rem)] lg:w-[calc(25%-0.94rem)]">
              <Reveal delay={(i % 4) * 0.08} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl panel px-3 py-6 text-center transition duration-500 hover:border-cyber/60 sm:p-6">
                  <span className="absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent via-cyber to-transparent opacity-60" />
                  <p className="font-display text-3xl font-black whitespace-nowrap text-gradient-cyber sm:text-5xl">
                    <CountUp value={s.value} />
                  </p>
                  <p className="mt-2 font-tech text-[0.6875rem] leading-snug font-semibold tracking-[0.06em] wrap-break-word hyphens-auto text-text-2 uppercase sm:text-sm sm:tracking-[0.15em]">
                    {s.label}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function WhatToExpect({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <section id="what-to-expect" aria-labelledby="expect-title" className="relative isolate overflow-hidden py-24 lg:py-28">
      <SectionBackdrop variant="alt" glow="left" />
      <div className="container-site relative grid items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <SectionHeading id="expect-title" kicker="The Experience" title={title} align="left" />
        <ul className="grid gap-4 sm:grid-cols-2">
          {items.map((item, i) => (
            <li key={i} className={items.length % 2 === 1 && i === items.length - 1 ? "sm:col-span-2" : undefined}>
              <Reveal delay={(i % 2) * 0.08} className="h-full">
                <div className="flex h-full items-start gap-4 rounded-2xl panel p-5 transition hover:border-cyber/50">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-linear-to-br from-cyber to-royal font-tech text-sm font-bold text-white">
                    {pad(i + 1)}
                  </span>
                  <p className="pt-2 font-display font-bold text-white">{item}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Who Should Attend                                                   */
/* ------------------------------------------------------------------ */

export function WhoShouldAttend({
  title,
  organisations,
  designations,
}: {
  title: string;
  organisations: string[];
  designations: string[];
}) {
  if (organisations.length === 0 && designations.length === 0) return null;
  return (
    <section id="who-should-attend" aria-labelledby="attend-title" className="relative isolate overflow-hidden py-24 lg:py-32">
      <SectionBackdrop variant="base" glow="right" grid />
      <div className="container-site relative">
        <SectionHeading id="attend-title" kicker="Audience" title={title} />
        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          {organisations.length > 0 && (
            <Reveal className="h-full">
              <div className="h-full rounded-2xl panel p-7">
                <h3 className="flex items-center gap-3 font-display text-xl font-extrabold text-white">
                  <Building2 className="size-6 text-cyber" /> Senior decision makers from
                </h3>
                <ul className="mt-6 space-y-2.5">
                  {organisations.map((o) => (
                    <li key={o} className="flex items-center gap-3 rounded-lg border border-rule bg-ink-0/40 px-4 py-2.5 text-text-2">
                      <span className="size-1.5 shrink-0 rounded-full bg-gold" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}
          {designations.length > 0 && (
            <Reveal delay={0.1} className="h-full">
              <div className="h-full rounded-2xl panel p-7">
                <h3 className="flex items-center gap-3 font-display text-xl font-extrabold text-white">
                  <UserCheck className="size-6 text-cyber" /> Target designations include
                </h3>
                <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {designations.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-sm text-text-2">
                      <BadgeCheck className="mt-0.5 size-4 shrink-0 text-teal" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Key Topics and Themes                                               */
/* ------------------------------------------------------------------ */

export function KeyTopics({ title, topics }: { title: string; topics: string[] }) {
  if (topics.length === 0) return null;
  return (
    <section id="topics" aria-labelledby="topics-title" className="relative isolate overflow-hidden py-24 lg:py-32">
      <SectionBackdrop variant="base" glow="left" grid />
      <div className="container-site relative">
        <SectionHeading id="topics-title" kicker="Agenda" title={title} />
        <ol className="mx-auto mt-14 max-w-5xl divide-y divide-rule border-y border-rule">
          {topics.map((t, i) => (
            <li key={i}>
              <Reveal y={16} delay={(i % 5) * 0.04}>
                <div className="group relative flex gap-5 py-5 transition sm:gap-8 sm:py-6">
                  <span className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-linear-to-b from-cyber to-teal transition-transform duration-500 ease-cyber group-hover:scale-y-100" />
                  <span className="w-10 shrink-0 pl-3 font-tech text-lg font-bold text-cyber sm:w-14 sm:text-2xl">{pad(i + 1)}</span>
                  <p className="font-display text-base leading-snug font-bold text-text-2 transition group-hover:text-white sm:text-lg">{t}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Who Should Sponsor                                                  */
/* ------------------------------------------------------------------ */

export function WhoShouldSponsor({ title, intro, categories }: { title: string; intro?: string; categories: ItemGroup[] }) {
  if (categories.length === 0) return null;
  return (
    <section id="sponsor" aria-labelledby="sponsor-title" className="relative isolate overflow-hidden py-24 lg:py-32">
      <SectionBackdrop variant="alt" glow="right" grid />
      <div className="container-site relative">
        <SectionHeading id="sponsor-title" kicker="Sponsorship" title={title} intro={intro} />
        <ul className="mt-14 grid items-start gap-4 lg:grid-cols-2">
          {categories.map((c, i) => (
            <li key={i}>
              <Reveal delay={(i % 2) * 0.06} y={16}>
                <details className="group rounded-2xl panel transition open:border-cyber/50" open={i < 2}>
                  <summary className="flex cursor-pointer list-none items-center gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-cyber/40 font-tech text-sm font-bold text-cyber transition group-open:bg-linear-to-br group-open:from-cyber group-open:to-royal group-open:text-white">
                      {pad(i + 1)}
                    </span>
                    <span className="flex-1 font-display text-base font-extrabold text-white sm:text-lg">{c.title}</span>
                    <span className="font-tech text-xs text-text-3">{c.items.length}</span>
                    <ChevronDown className="size-5 shrink-0 text-cyber transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <ul className="grid gap-x-6 gap-y-2.5 border-t border-rule px-5 pt-5 pb-6 sm:grid-cols-2 sm:px-6">
                    {c.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-text-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyber" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </details>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Top Reasons to Get Involved                                         */
/* ------------------------------------------------------------------ */

export function Reasons({ title, items, background }: { title: string; items: TitledText[]; background: string }) {
  if (items.length === 0) return null;
  return (
    <section id="reasons" aria-labelledby="reasons-title" className="relative isolate overflow-hidden py-24 lg:py-32">
      <SectionBackdrop variant="photo" image={background} veil="center" />
      <div className="container-site relative">
        <SectionHeading id="reasons-title" kicker="Get Involved" title={title} />
        <ol className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item, i) => (
            <li key={i}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <article className="group h-full rounded-2xl border border-white/10 bg-ink-1/70 p-7 backdrop-blur-md transition duration-500 ease-cyber hover:-translate-y-1 hover:border-cyber/60">
                  <span className="font-display text-5xl font-black text-gradient-cyber">{pad(i + 1)}</span>
                  <h3 className="mt-4 font-display text-lg leading-snug font-extrabold text-white">{item.title}</h3>
                  {item.text && <p className="mt-3 text-sm leading-relaxed text-text-2">{item.text}</p>}
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact Us                                                          */
/* ------------------------------------------------------------------ */

export function ContactBand({
  title,
  intro,
  email,
  phone,
  mailto,
}: {
  title: string;
  intro: string;
  email: string;
  phone: string;
  mailto: string;
}) {
  const tel = phone.replace(/[^\d+]/g, "");
  return (
    <section id="contact-us" aria-labelledby="contact-title" className="relative isolate overflow-hidden py-20 lg:py-24">
      <SectionBackdrop variant="deep" glow="left" grid />
      <div className="container-site relative">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-cyber/40 bg-linear-to-br from-royal/50 via-ink-2 to-ink-1 p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <OrbitRings className="absolute -top-1/2 -right-24 aspect-square w-130 opacity-50" />
            <div className="relative">
              <h2 id="contact-title" className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-3 text-lg text-text-2">{intro}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-6">
                <a href={`mailto:${email}`} className="group inline-flex items-center gap-3 text-text-2 transition hover:text-white">
                  <span className="grid size-10 place-items-center rounded-lg border border-rule-2 text-cyber transition group-hover:bg-cyber group-hover:text-white">
                    <Mail className="size-4" />
                  </span>
                  {email}
                </a>
                <a href={`tel:${tel}`} className="group inline-flex items-center gap-3 text-text-2 transition hover:text-white">
                  <span className="grid size-10 place-items-center rounded-lg border border-rule-2 text-cyber transition group-hover:bg-cyber group-hover:text-white">
                    <Phone className="size-4" />
                  </span>
                  {phone}
                </a>
              </div>
            </div>
            <a
              href={mailto}
              className="group relative mt-8 inline-flex shrink-0 items-center gap-2 rounded-full bg-linear-to-r from-cyber to-royal px-7 py-3.5 font-display font-bold text-white shadow-[0_10px_40px_-10px_rgb(40_161_239/0.9)] transition hover:shadow-[0_10px_50px_-6px_rgb(40_161_239/1)] lg:mt-0"
            >
              Partner With Us
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
