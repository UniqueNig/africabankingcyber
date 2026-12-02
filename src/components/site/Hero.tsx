"use client";

import { ArrowDown, ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import Image from "next/image";
import { NetworkCanvas } from "../ui/NetworkCanvas";
import { HeroEmblem } from "./HeroEmblem";

type Cta = { label: string; href: string };

type Props = {
  title: string;
  subtitle: string;
  images: string[];
  /** Small line above the title, e.g. the host cities. */
  eyebrow: string[];
  primary: Cta;
  secondary: Cta;
  /** Date and place rows under the subtitle (regional pages). */
  date?: string;
  place?: string;
  /** Logo inside the banner circle. */
  emblemLogo?: string;
  /** Target of the "Scroll" cue. */
  scrollTo?: { href: string; label: string };
};

const linkTarget = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});

const SLIDE_MS = 8000;
const ease = [0.16, 1, 0.3, 1] as const;

export function Hero({
  title,
  subtitle,
  images,
  eyebrow,
  primary,
  secondary,
  date,
  place,
  emblemLogo = "/brand/logo-main-light.webp",
  scrollTo = { href: "#about", label: "Scroll to About the Summit" },
}: Props) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % images.length), SLIDE_MS);
    return () => clearInterval(id);
  }, [images.length]);

  return (
    <section aria-label="Introduction" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink-0">
      {/* Slides */}
      {images.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-cyber ${i === index ? "z-[1] opacity-100" : "z-0 opacity-0"}`}
          aria-hidden={i !== index}
        >
          <Image
            src={src}
            alt="Cyber security operations centre"
            fill
            sizes="100vw"
            preload={i === 0}
            className={`object-cover ${i === index ? "scale-100" : "scale-105"} transition-transform duration-[8000ms] ease-linear`}
          />
        </div>
      ))}

      {/* Legibility gradients + cyber layers */}
      <div className="pointer-events-none absolute inset-0 z-[2] bg-linear-to-t from-ink-1 via-ink-1/55 to-ink-0/40" />
      <div className="pointer-events-none absolute inset-0 z-[2] bg-linear-to-r from-ink-0/90 via-ink-0/40 to-transparent" />
      <NetworkCanvas className="absolute inset-0 z-[3] opacity-70" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-px animate-scan bg-linear-to-r from-transparent via-cyber to-transparent shadow-[0_0_24px_4px_rgb(40_161_239/0.6)]" />

      {/* Copy */}
      <div className="pointer-events-none relative z-[4] w-full pt-36 pb-20 sm:pb-24">
        <div className="container-site lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:items-center lg:gap-16 xl:grid-cols-[minmax(0,1fr)_420px] xl:gap-24">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease }}
              className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-2 font-tech text-[11px] font-semibold tracking-[0.16em] text-cyber-2 uppercase sm:gap-x-3 sm:text-sm sm:tracking-[0.25em]"
            >
              <span className="hidden h-px w-10 bg-cyber sm:block" />
              {eyebrow.map((c, i) => (
                <span key={c} className="flex items-center gap-2 sm:gap-3">
                  {i > 0 && <span className="size-1 rounded-full bg-gold" />}
                  {c}
                </span>
              ))}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease }}
              className="font-display text-4xl leading-[1.05] font-black tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              {renderTitle(title)}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.25, ease }}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-text-2 sm:text-xl"
            >
              {subtitle}
            </motion.p>

            {(date || place) && (
              <motion.ul
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.32, ease }}
                className="mt-7 space-y-3"
              >
                {date && (
                  <li className="flex items-center gap-4 font-display text-xl font-extrabold text-white sm:text-2xl">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-cyber/50 bg-ink-1/50 text-cyber-2 shadow-[0_0_20px_-4px_rgb(40_161_239/0.7)]">
                      <CalendarDays className="size-5" />
                    </span>
                    {date}
                  </li>
                )}
                {place && (
                  <li className="flex items-center gap-4 font-tech text-sm font-semibold tracking-[0.2em] text-text-2 uppercase sm:text-base">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-cyber/50 bg-ink-1/50 text-cyber-2 shadow-[0_0_20px_-4px_rgb(40_161_239/0.7)]">
                      <MapPin className="size-5" />
                    </span>
                    {place}
                  </li>
                )}
              </motion.ul>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease }}
              className="pointer-events-auto mt-9 flex flex-wrap gap-3"
            >
              <a
                href={primary.href}
                {...linkTarget(primary.href)}
                className="group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-cyber to-royal px-7 py-3.5 font-display font-bold text-white shadow-[0_10px_40px_-10px_rgb(40_161_239/0.9)] transition hover:shadow-[0_10px_50px_-6px_rgb(40_161_239/1)]"
              >
                {primary.label}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={secondary.href}
                {...linkTarget(secondary.href)}
                className="inline-flex items-center gap-2 rounded-full border border-rule-2 bg-ink-1/40 px-7 py-3.5 font-display font-bold text-white backdrop-blur-md transition hover:border-cyber hover:text-cyber-2"
              >
                {secondary.label}
              </a>
            </motion.div>
          </div>

          {/* Emblem circle (desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.2, ease }}
            className="hidden lg:block"
          >
            <HeroEmblem logo={emblemLogo} />
          </motion.div>
        </div>
      </div>

      {/* Slide progress */}
      {images.length > 1 && (
        <div className="absolute right-5 bottom-8 z-[5] flex gap-2 sm:right-8">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show slide ${i + 1}`}
              aria-current={i === index}
              className="relative h-1 w-10 overflow-hidden rounded-full bg-white/20"
            >
              {i === index && (
                <motion.span
                  key={index}
                  className="absolute inset-y-0 left-0 bg-cyber"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
      )}

      <a
        href={scrollTo.href}
        aria-label={scrollTo.label}
        className="absolute bottom-7 left-1/2 z-[5] hidden -translate-x-1/2 flex-col items-center gap-2 font-tech text-[10px] tracking-[0.3em] text-text-3 uppercase sm:flex"
      >
        Scroll
        <ArrowDown className="size-4 animate-bounce text-cyber" />
      </a>
    </section>
  );
}

/** Highlight "Cyber-AI" in the title with the brand gradient. */
function renderTitle(title: string) {
  const key = "Cyber-AI";
  const at = title.indexOf(key);
  if (at < 0) return title;
  return (
    <>
      {title.slice(0, at)}
      <span className="text-gradient-cyber whitespace-nowrap">{key}</span>
      {title.slice(at + key.length)}
    </>
  );
}
