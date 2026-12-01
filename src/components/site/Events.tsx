import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import type { SummitEvent } from "@/lib/types";
import { CompareImage } from "../ui/CompareImage";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Events({ events }: { events: SummitEvent[] }) {
  return (
    <section id="events" aria-labelledby="events-title" className="relative py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-rule-2 to-transparent" />
      <div className="absolute top-1/3 -left-40 size-[480px] rounded-full bg-cyber/10 blur-[120px]" aria-hidden />

      <div className="container-site relative">
        <SectionHeading id="events-title" kicker="Upcoming" title="Our Upcoming Events Across Africa" />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {events.map((event, i) => (
            <Reveal key={event.slug} delay={i * 0.1} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl panel transition duration-500 ease-cyber hover:-translate-y-1.5 hover:border-cyber/60 hover:shadow-[0_24px_60px_-24px_rgb(40_161_239/0.6)]">
                <CompareImage
                  src={event.image}
                  alt={`${event.city}, ${event.country}`}
                  sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                  initial={50}
                  className="aspect-[4/3]"
                />
                <span className="absolute top-3 left-3 rounded-md bg-ink-0/70 px-2.5 py-1 font-tech text-[11px] font-semibold tracking-[0.2em] text-cyber-2 uppercase backdrop-blur">
                  0{i + 1} · {event.navLabel}
                </span>

                <div className="flex flex-1 flex-col p-6 text-center">
                  <h3 className="font-display text-lg leading-snug font-extrabold text-white">{event.title}</h3>
                  <ul className="mt-4 space-y-2 text-sm text-text-3">
                    <li className="flex items-start justify-center gap-2">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                      <span>{event.venue ? `${event.venue}, ` : ""}{event.city}, {event.country}</span>
                    </li>
                    <li className="flex items-center justify-center gap-2">
                      <CalendarDays className="size-4 shrink-0 text-gold" />
                      <span>{event.dateLabel ?? "Date to be announced"}</span>
                    </li>
                  </ul>
                  <div className="mt-auto pt-6">
                    <a
                      href={event.websiteUrl ?? "#events"}
                      {...(event.websiteUrl?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      aria-label={`View website: ${event.title}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-ink-0 px-5 py-3 font-display text-sm font-bold tracking-wider text-white uppercase ring-1 ring-rule-2 transition group-hover:bg-linear-to-r group-hover:from-cyber group-hover:to-royal group-hover:ring-transparent"
                    >
                      View Website
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
