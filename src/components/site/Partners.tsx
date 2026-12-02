import type { CSSProperties } from "react";
import type { Partner } from "@/lib/types";
import { Reveal } from "../ui/Reveal";
import { SectionBackdrop } from "../ui/SectionBackdrop";
import { SectionHeading } from "../ui/SectionHeading";
import { LogoTile } from "./LogoTile";

/** "Past Event Partners" as a continuous two-row logo slideshow. */
export function PastPartners({ partners, background }: { partners: Partner[]; background: string }) {
  if (partners.length === 0) return null;
  const half = Math.ceil(partners.length / 2);
  const rows = [partners.slice(0, half), partners.slice(half)];

  return (
    <section id="partners" aria-labelledby="partners-title" className="relative isolate overflow-hidden py-24 lg:py-28">
      <SectionBackdrop variant="photo" image={background} veil="center" />
      <div className="container-site">
        <SectionHeading id="partners-title" kicker="Trusted By" title="Past Event Partners" />
      </div>
      <Reveal className="mt-14 space-y-5">
        {rows.map((row, r) => (
          <div key={r} className="group mask-fade-x flex overflow-hidden">
            <ul
              className={`flex w-max shrink-0 gap-5 pr-5 group-hover:[animation-play-state:paused] ${r % 2 ? "animate-marquee-reverse" : "animate-marquee"}`}
              style={{ "--marquee-duration": `${row.length * 5}s` } as CSSProperties}
            >
              {/* Two copies so the -50% translate loops seamlessly */}
              {[...row, ...row].map((p, i) => (
                <li key={`${p.name}-${i}`} aria-hidden={i >= row.length}>
                  <LogoTile partner={p} className="h-24 w-48 sm:h-28 sm:w-56" />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

/** "Regional Media Partners" as a grid. */
export function MediaPartners({ partners }: { partners: Partner[] }) {
  if (partners.length === 0) return null;
  return (
    <section id="media-partners" aria-labelledby="media-title" className="relative isolate overflow-hidden py-24 lg:py-28">
      <SectionBackdrop variant="base" glow="right" />
      <div className="container-site relative">
        <SectionHeading id="media-title" kicker="In The Media" title="Regional Media Partners" />
        <ul className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {partners.map((p, i) => (
            <li key={p.name}>
              <Reveal delay={(i % 4) * 0.08}>
                <LogoTile partner={p} className="h-28 w-full sm:h-32" />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
