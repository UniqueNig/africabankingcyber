import Image from "next/image";
import { UserRound } from "lucide-react";
import type { Advisor } from "@/lib/types";
import { Reveal } from "../ui/Reveal";
import { SectionBackdrop } from "../ui/SectionBackdrop";
import { SectionHeading } from "../ui/SectionHeading";

export function Advisors({ advisors }: { advisors: Advisor[] }) {
  const pending = advisors.length === 0;
  return (
    <section id="advisors" aria-labelledby="advisors-title" className="relative isolate overflow-hidden py-24 lg:py-32">
      <SectionBackdrop variant="alt" glow="left" grid />
      <div className="container-site relative">
        <SectionHeading
          id="advisors-title"
          kicker="Leadership"
          title="Global Advisors"
          intro="Senior leaders from banking, cybersecurity and technology who guide the summit's agenda."
        />

        <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {pending
            ? Array.from({ length: 4 }, (_, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <div className="flex aspect-[3/4] flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-rule-2 bg-ink-2/40 text-center">
                    <span className="grid size-16 place-items-center rounded-full border border-rule-2 text-cyber-2">
                      <UserRound className="size-7" />
                    </span>
                    <span className="font-tech text-xs tracking-[0.2em] text-text-3 uppercase">To be announced</span>
                  </div>
                </Reveal>
              ))
            : advisors.map((a, i) => (
                <Reveal key={a.name} delay={(i % 4) * 0.08}>
                  <figure className="group relative overflow-hidden rounded-2xl border border-rule bg-ink-2">
                    <div className="relative aspect-[3/4]">
                      <Image
                        src={a.photo}
                        alt={a.name}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                        className="object-cover grayscale transition duration-700 ease-cyber group-hover:scale-105 group-hover:grayscale-0"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-ink-0 via-ink-0/30 to-transparent" />
                    </div>
                    <figcaption className="absolute inset-x-0 bottom-0 p-5">
                      <p className="font-display text-lg font-extrabold text-white">{a.name}</p>
                      <p className="mt-1 text-sm text-cyber-2">{a.role}</p>
                      <p className="text-sm text-text-3">
                        {a.organization}
                        {a.country ? ` · ${a.country}` : ""}
                      </p>
                    </figcaption>
                    <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-cyber to-gold transition-transform duration-700 ease-cyber group-hover:scale-x-100" />
                  </figure>
                </Reveal>
              ))}
        </div>
      </div>
    </section>
  );
}
