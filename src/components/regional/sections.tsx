import Image from "next/image";
import {
  ArrowRight,
  ChevronDown,
  Mail,
  Phone,
  Sparkles,
  Zap,
} from "lucide-react";
import type { ItemGroup, Stat, TitledText } from "@/lib/types";
import { Reveal } from "../ui/Reveal";
import { OrbitRings, SectionBackdrop } from "../ui/SectionBackdrop";
import { SectionHeading } from "../ui/SectionHeading";
import { CountUp } from "./CountUp";
import { ExpandableList } from "./ExpandableList";
import { ReadMore } from "./ReadMore";

const pad = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ */
/* Event Overview                                                      */
/* ------------------------------------------------------------------ */

type OverviewProps = {
  title: string;
  paragraphs: string[];
  image?: string;
  region: string;
  edition: string;
};

export function Overview({ title, paragraphs, image, region, edition }: OverviewProps) {
  if (paragraphs.length === 0) return null;
  return (
    <section id="overview" aria-labelledby="overview-title" className="relative isolate overflow-hidden py-24 lg:py-32">
      <SectionBackdrop variant="base" glow="right" grid />
      <div
        className={`container-site relative grid items-center gap-12 lg:gap-16 ${image ? "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]" : ""}`}
      >
        <div className={image ? undefined : "max-w-4xl"}>
          <SectionHeading id="overview-title" kicker={`${region} · ${edition}`} title={title} align="left" />
          <Reveal delay={0.08} className="mt-6">
            <ReadMore paragraphs={paragraphs} />
          </Reveal>
        </div>

        {image && (
          <Reveal delay={0.15} className="relative">
            <OrbitRings className="absolute top-1/2 left-1/2 -z-10 aspect-square w-[115%] -translate-x-1/2 -translate-y-1/2 opacity-60" />
            <div className="group relative aspect-[3/2] overflow-hidden rounded-2xl border border-rule-2 shadow-[0_30px_80px_-30px_rgb(40_161_239/0.45)]">
              <Image
                src={image}
                alt="Panel session at a past summit"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover transition duration-700 ease-cyber group-hover:scale-105"
              />
              <span className="absolute inset-x-0 top-0 h-px animate-scan bg-cyber/80 [animation-duration:5s]" />
            </div>
          </Reveal>
        )}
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
        <ExpandableList as="ol" limit={4} className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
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
        </ExpandableList>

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
        <ExpandableList limit={6} className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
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
        </ExpandableList>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Event in Numbers + What to Expect                                   */
/* ------------------------------------------------------------------ */

export function EventNumbers({ title, stats, background }: { title: string; stats: Stat[]; background?: string }) {
  if (stats.length === 0) return null;
  const [lead, ...rest] = stats;
  return (
    <section id="numbers" aria-labelledby="numbers-title" className="relative isolate overflow-hidden py-24 lg:py-32">
      {background ? (
        <SectionBackdrop variant="photo" image={background} veil="left" />
      ) : (
        <SectionBackdrop variant="base" glow="right" />
      )}
      <div className="container-site relative">
        <SectionHeading id="numbers-title" kicker="At a Glance" title={title} align="left" />

        <div className={`mt-12 grid items-center gap-14 lg:mt-8 lg:gap-16 ${rest.length ? "lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]" : ""}`}>
          {/* Headline figure in the ring */}
          <Reveal className="relative mx-auto aspect-square w-full max-w-[min(100%,26rem)]">
            <OrbitRings className="absolute inset-0" />
            <div className="absolute inset-[19%] grid place-items-center rounded-full border border-cyber/40 bg-[radial-gradient(circle_at_50%_35%,#0d2a6b,#071233_70%)] p-6 text-center shadow-[0_0_60px_-10px_rgb(40_161_239/0.55),inset_0_0_40px_rgb(40_161_239/0.18)]">
              <div>
                <p className="font-display text-5xl font-black whitespace-nowrap text-cyber sm:text-6xl lg:text-7xl">
                  <CountUp value={lead.value} />
                </p>
                <p className="mx-auto mt-2 max-w-[12rem] text-sm leading-snug font-bold text-white sm:text-base">{lead.label}</p>
              </div>
            </div>
          </Reveal>

          {/* The other figures */}
          {rest.length > 0 && (
            <ul className="border-t border-cyber/30">
              {rest.map((s, i) => (
                <li key={i} className="group relative border-b border-cyber/30">
                  <Reveal delay={i * 0.06} y={12} className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-4 py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6 sm:py-6">
                    <p className="font-display text-4xl font-black whitespace-nowrap text-white sm:text-5xl">
                      <CountUp value={s.value} />
                    </p>
                    <p className="text-base leading-snug font-bold text-text-2 sm:text-lg">{s.label}</p>
                  </Reveal>
                  <span className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-linear-to-r from-cyber to-teal transition-transform duration-700 ease-cyber group-hover:scale-x-100" />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export function WhatToExpect({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <section id="what-to-expect" aria-labelledby="expect-title" className="relative isolate overflow-hidden py-24 lg:py-28">
      <SectionBackdrop variant="base" glow="right" />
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
  image,
}: {
  title: string;
  organisations: string[];
  designations: string[];
  image?: string;
}) {
  if (organisations.length === 0 && designations.length === 0) return null;
  return (
    <section id="who-should-attend" aria-labelledby="attend-title" className="relative isolate overflow-hidden py-24 lg:py-32">
      <SectionBackdrop variant="alt" glow="left" grid />
      <div className="container-site relative">
        <SectionHeading id="attend-title" kicker="Audience" title={title} align="left" />

        {/* Organisations as pills */}
        {organisations.length > 0 && (
          <div className="mt-10">
            <h3 className="font-tech text-xs font-semibold tracking-[0.25em] text-cyber-2 uppercase">Senior decision makers from</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {organisations.map((o, i) => (
                <li key={o}>
                  <Reveal delay={(i % 4) * 0.05} y={12} className="h-full">
                    <span className="flex h-full min-h-14 items-center rounded-full border border-cyber/25 bg-ink-1/80 px-6 py-3 text-sm leading-snug font-semibold text-white transition duration-300 hover:border-cyber hover:bg-cyber/10">
                      {o}
                    </span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Ringed photo + designations */}
        {designations.length > 0 && (
          <div className={`mt-20 grid items-center gap-14 ${image ? "lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16" : ""}`}>
            {image && (
              <Reveal className="relative mx-auto aspect-square w-full max-w-[min(100%,26rem)]">
                {[0, 4, 8, 12].map((inset, i) => (
                  <span
                    key={inset}
                    aria-hidden
                    className="absolute rounded-full border border-cyber-2/20"
                    style={{ inset: `${inset}%`, opacity: 0.45 + i * 0.15 }}
                  />
                ))}
                <span aria-hidden className="absolute inset-0 animate-spin-slow [animation-duration:30s]">
                  <span className="absolute top-1/2 left-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyber shadow-[0_0_14px_3px_rgb(40_161_239/0.9)]" />
                </span>
                <div className="absolute inset-[16%] overflow-hidden rounded-full border-2 border-cyber shadow-[0_0_50px_-8px_rgb(40_161_239/0.7)]">
                  <Image src={image} alt="Delegates at a past summit" fill sizes="(min-width: 1024px) 30vw, 70vw" className="object-cover" />
                </div>
              </Reveal>
            )}

            <div>
              <Reveal>
                <h3 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Target <span className="text-gradient-cyber">designations include</span>
                </h3>
              </Reveal>
              <ul className="mt-7 grid gap-x-10 sm:grid-cols-2">
                {designations.map((d, i) => (
                  <li key={d} className={`border-b border-cyber/20 ${i < 2 ? "sm:border-t" : ""} ${i === 0 ? "border-t" : ""}`}>
                    <Reveal delay={Math.min(i, 12) * 0.03} y={8} className="flex items-start gap-3 py-3 text-sm leading-snug text-text-2">
                      <span aria-hidden className="mt-1 size-2 shrink-0 rounded-full border-2 border-cyber" />
                      {d}
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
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
      <SectionBackdrop variant="alt" glow="left" grid />
      <div className="container-site relative">
        <SectionHeading id="topics-title" kicker="Agenda" title={title} />
        <ExpandableList as="ol" limit={5} className="mx-auto mt-14 max-w-5xl divide-y divide-rule border-y border-rule">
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
        </ExpandableList>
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
