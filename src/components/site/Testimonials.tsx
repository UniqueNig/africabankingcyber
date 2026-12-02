"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Video } from "@/lib/types";
import { Reveal } from "../ui/Reveal";
import { SectionBackdrop } from "../ui/SectionBackdrop";
import { SectionHeading } from "../ui/SectionHeading";
import { useVideoModal } from "../ui/VideoModal";
import { PlayBadge, ytThumb } from "./Videos";

/** Vertical video cards in a looping carousel. */
export function Testimonials({ items, background }: { items: Video[]; background: string }) {
  const { open } = useVideoModal();
  const [ref, api] = useEmblaCarousel({ loop: items.length > 3, align: "start" }, [
    Autoplay({ delay: 4500, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);
  if (items.length === 0) return null;

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="relative isolate overflow-hidden py-24 lg:py-32">
      <SectionBackdrop variant="photo" image={background} veil="left" />
      <div className="container-site relative">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="testimonials-title" kicker="Testimonials" title="Testimonials from our Community" align="left" />
          <div className="flex gap-2">
            <NavButton label="Previous testimonial" onClick={() => api?.scrollPrev()}>
              <ChevronLeft className="size-5" />
            </NavButton>
            <NavButton label="Next testimonial" onClick={() => api?.scrollNext()}>
              <ChevronRight className="size-5" />
            </NavButton>
          </div>
        </div>

        <Reveal className="mt-12">
          <div className="overflow-hidden" ref={ref}>
            <ul className="-ml-5 flex touch-pan-y">
              {items.map((t) => (
                <li key={t.youtubeId} className="min-w-0 shrink-0 basis-[78%] pl-5 sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                  <button
                    type="button"
                    onClick={() => open(t.youtubeId, `${t.person ?? ""} — ${t.title}`)}
                    aria-label={`Play testimonial from ${t.person ?? t.title}`}
                    className="group relative block aspect-[9/15] w-full overflow-hidden rounded-3xl border border-rule-2 text-left shadow-[0_20px_50px_-25px_rgb(0_0_0/0.9)] transition duration-500 ease-cyber hover:border-cyber/70"
                  >
                    <Image
                      src={ytThumb(t.youtubeId)}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 80vw"
                      className="scale-[1.35] object-cover transition duration-700 ease-cyber group-hover:scale-[1.45]"
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-ink-0 from-15% via-ink-0/55 via-45% to-ink-0/5" />
                    <span className="absolute top-4 right-4">
                      <PlayBadge size="sm" />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 p-5">
                      {t.label && (
                        <span className="mb-3 inline-block rounded-full border border-gold/60 bg-ink-0/50 px-3 py-1 text-[11px] font-semibold text-gold backdrop-blur">
                          {t.label}
                        </span>
                      )}
                      {t.person && (
                        <span className="block font-display text-base font-extrabold tracking-wide text-white uppercase">{t.person}</span>
                      )}
                      {t.role && <span className="mt-1 block text-sm leading-snug text-text-2">{t.role}</span>}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function NavButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-12 place-items-center rounded-full border border-rule-2 text-white transition hover:border-cyber hover:bg-cyber"
    >
      {children}
    </button>
  );
}
