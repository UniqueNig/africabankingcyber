"use client";

import Image from "next/image";
import { PlayBadge, ytThumb } from "../site/Videos";
import { Reveal } from "../ui/Reveal";
import { SectionBackdrop } from "../ui/SectionBackdrop";
import { SectionHeading } from "../ui/SectionHeading";
import { useVideoModal } from "../ui/VideoModal";

type Props = { title: string; eventName?: string; images: string[]; videos: string[] };

/** "Past Events on AI": pictures and videos from an earlier edition. */
export function PastEvents({ title, eventName, images, videos }: Props) {
  const { open } = useVideoModal();
  if (images.length === 0 && videos.length === 0) return null;
  const label = eventName || "Past event";

  return (
    <section id="past-events" aria-labelledby="past-events-title" className="relative isolate overflow-hidden py-24 lg:py-32">
      <SectionBackdrop variant="base" glow="right" grid />
      <div className="container-site relative">
        <SectionHeading id="past-events-title" kicker={eventName} kickerBelow title={title} />

        {videos.length > 0 && (
          <ul className="mt-14 grid gap-6 sm:grid-cols-2">
            {videos.map((id, i) => (
              <li key={id}>
                <Reveal delay={(i % 2) * 0.1}>
                  <button
                    type="button"
                    onClick={() => open(id, `${label} — video ${i + 1}`)}
                    aria-label={`Play ${label} video ${i + 1}`}
                    className="group relative block aspect-video w-full overflow-hidden rounded-2xl panel transition duration-500 ease-cyber hover:-translate-y-1 hover:border-cyber/60 hover:shadow-[0_24px_60px_-24px_rgb(40_161_239/0.6)]"
                  >
                    <Image src={ytThumb(id)} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 ease-cyber group-hover:scale-105" />
                    <span className="absolute inset-0 bg-linear-to-t from-ink-0/85 via-ink-0/10 to-transparent" />
                    <span className="absolute inset-0 grid place-items-center">
                      <PlayBadge />
                    </span>
                    <span className="absolute bottom-4 left-5 font-tech text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                      {label} · {String(i + 1).padStart(2, "0")}
                    </span>
                  </button>
                </Reveal>
              </li>
            ))}
          </ul>
        )}

        {images.length > 0 && (
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {images.map((src, i) => (
              <li key={src}>
                <Reveal delay={i * 0.05} y={16}>
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-rule-2">
                    <Image
                      src={src}
                      alt={`${label} — photo ${i + 1}`}
                      fill
                      sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                      className="object-cover transition duration-700 ease-cyber group-hover:scale-110"
                    />
                    <span className="absolute inset-0 bg-ink-0/20 transition group-hover:bg-transparent" />
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
