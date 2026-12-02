"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import type { GalleryImage } from "@/lib/types";
import { Reveal } from "../ui/Reveal";
import { SectionBackdrop } from "../ui/SectionBackdrop";
import { SectionHeading } from "../ui/SectionHeading";

const AUTOPLAY_MS = 5000;

export function Gallery({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [thumbsRef, thumbsApi] = useEmblaCarousel({ containScroll: "keepSnaps", dragFree: true });

  const count = images.length;
  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    thumbsApi?.scrollTo(index);
  }, [index, thumbsApi]);

  useEffect(() => {
    if (!playing || hovered || count < 2) return;
    const id = setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [index, playing, hovered, count, go]);

  if (count === 0) return null;
  const current = images[index];

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative isolate overflow-hidden py-24 lg:py-32">
      <SectionBackdrop variant="alt" glow="right" grid />
      <div className="container-site relative">
        <SectionHeading id="gallery-title" kicker="Gallery" title="Our Past Events in Pictures" />

        <Reveal className="mx-auto mt-14 max-w-5xl">
          <div
            className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-rule-2 bg-ink-0 shadow-[0_30px_80px_-30px_rgb(40_161_239/0.45)] sm:aspect-video"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") go(index - 1);
              if (e.key === "ArrowRight") go(index + 1);
            }}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Event photos"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={current.src}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Blurred fill so portrait photos don't leave empty bars */}
                <Image src={current.src} alt="" fill sizes="10vw" className="scale-110 object-cover opacity-50 blur-2xl" aria-hidden />
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="(min-width: 1024px) 1024px, 100vw"
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>

            {/* Warm the cache for the next photo so transitions are never blank */}
            <Image
              src={images[(index + 1) % count].src}
              alt=""
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="pointer-events-none invisible"
              loading="eager"
              aria-hidden
            />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink-0/80 to-transparent" />

            <div className="absolute bottom-4 left-5 font-tech text-sm font-semibold tracking-widest text-white" aria-live="polite">
              <span className="text-cyber">{String(index + 1).padStart(2, "0")}</span>
              <span className="text-text-3"> / {String(count).padStart(2, "0")}</span>
            </div>

            <div className="absolute right-4 bottom-4 flex gap-2">
              <CtrlButton label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying((p) => !p)}>
                {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
              </CtrlButton>
              <CtrlButton label="Previous photo" onClick={() => go(index - 1)}>
                <ChevronLeft className="size-5" />
              </CtrlButton>
              <CtrlButton label="Next photo" onClick={() => go(index + 1)}>
                <ChevronRight className="size-5" />
              </CtrlButton>
            </div>

            {playing && !hovered && (
              <motion.span
                key={`bar-${index}`}
                className="absolute top-0 left-0 h-0.5 bg-cyber"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
              />
            )}
          </div>

          {/* Thumbnails */}
          <div className="mt-4 overflow-hidden" ref={thumbsRef}>
            <ul className="flex gap-3">
              {images.map((img, i) => (
                <li key={img.src} className="min-w-0 shrink-0 basis-[22%] sm:basis-[15%] lg:basis-[12%]">
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show photo ${i + 1}`}
                    aria-current={i === index}
                    className={`relative block aspect-[4/3] w-full overflow-hidden rounded-lg border-2 transition duration-300 ${
                      i === index ? "border-cyber opacity-100 shadow-[0_0_20px_-4px_rgb(40_161_239/0.9)]" : "border-transparent opacity-50 hover:opacity-90"
                    }`}
                  >
                    <Image src={img.src} alt="" fill sizes="160px" className="object-cover" />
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

function CtrlButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-10 place-items-center rounded-full border border-white/30 bg-ink-0/50 text-white backdrop-blur transition hover:border-cyber hover:bg-cyber"
    >
      {children}
    </button>
  );
}
