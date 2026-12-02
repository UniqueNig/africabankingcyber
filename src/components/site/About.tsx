import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { OrbitRings, SectionBackdrop } from "../ui/SectionBackdrop";
import { SectionHeading } from "../ui/SectionHeading";

type Props = { title: string; paragraphs: string[]; image: string; regions: string[] };

export function About({ title, paragraphs, image, regions }: Props) {
  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate overflow-hidden py-24 lg:py-32">
      <SectionBackdrop variant="base" glow="right" grid />

      <div className="container-site relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading id="about-title" kicker="The Summit" title={title} align="left" />
          <div className="mt-6 space-y-5 text-base leading-relaxed text-text-2 sm:text-lg">
            {paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.08}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <ul className="mt-8 flex flex-wrap gap-3">
              {regions.map((r) => (
                <li
                  key={r}
                  className="inline-flex items-center gap-2 rounded-lg border border-rule-2 bg-ink-2/60 px-4 py-2 font-tech text-sm font-semibold tracking-wide text-white"
                >
                  <ShieldCheck className="size-4 text-teal" />
                  {r}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="relative">
          <OrbitRings className="absolute top-1/2 left-1/2 -z-10 aspect-square w-[118%] -translate-x-1/2 -translate-y-1/2 opacity-80" />
          {/* HUD frame */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-rule-2">
            <Image src={image} alt="Speaker at a past OLAK Events summit" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-ink-1/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 top-0 h-px animate-scan bg-cyber/80 [animation-duration:5s]" />
          </div>
          {[
            "-top-3 -left-3 border-t-2 border-l-2",
            "-top-3 -right-3 border-t-2 border-r-2",
            "-bottom-3 -left-3 border-b-2 border-l-2",
            "-right-3 -bottom-3 border-r-2 border-b-2",
          ].map((pos) => (
            <span key={pos} aria-hidden className={`absolute size-8 rounded-sm border-cyber ${pos}`} />
          ))}
          <div className="absolute -bottom-6 left-6 flex animate-float items-center gap-3 rounded-xl panel px-4 py-3 shadow-2xl sm:left-10">
            <span className="grid size-10 place-items-center rounded-lg bg-linear-to-br from-cyber to-royal">
              <ShieldCheck className="size-5 text-white" />
            </span>
            <span className="font-display text-sm leading-tight font-bold text-white">
              Cyber · AI · Resilience
              <span className="block font-sans text-xs font-medium text-text-3">For Africa&apos;s financial sector</span>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
