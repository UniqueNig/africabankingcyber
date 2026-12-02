"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import type { Video } from "@/lib/types";
import { Reveal } from "../ui/Reveal";
import { SectionBackdrop } from "../ui/SectionBackdrop";
import { SectionHeading } from "../ui/SectionHeading";
import { useVideoModal } from "../ui/VideoModal";

export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/sddefault.jpg`;

export function PlayBadge({ size = "lg" }: { size?: "sm" | "lg" }) {
  const s = size === "lg" ? "size-16" : "size-11";
  return (
    <span className={`relative grid ${s} place-items-center`}>
      <span className="absolute inset-0 animate-ping-slow rounded-full bg-cyber/60" />
      <span className={`relative grid ${s} place-items-center rounded-full border-2 border-white/80 bg-ink-0/40 text-white backdrop-blur transition duration-500 group-hover:scale-110 group-hover:border-cyber group-hover:bg-cyber`}>
        <Play className={size === "lg" ? "ml-1 size-6 fill-current" : "ml-0.5 size-4 fill-current"} />
      </span>
    </span>
  );
}

export function Videos({ videos }: { videos: Video[] }) {
  const { open } = useVideoModal();
  if (videos.length === 0) return null;

  return (
    <section id="videos" aria-labelledby="videos-title" className="relative isolate overflow-hidden py-24 lg:py-32">
      <SectionBackdrop variant="base" glow="left" />
      <div className="container-site relative">
        <SectionHeading id="videos-title" kicker="Watch" title="Our Events in Videos" />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2">
          {videos.map((v, i) => (
            <li key={v.youtubeId}>
              <Reveal delay={(i % 2) * 0.1}>
                <button
                  type="button"
                  onClick={() => open(v.youtubeId, v.title)}
                  className="group block w-full overflow-hidden rounded-2xl panel text-left transition duration-500 ease-cyber hover:-translate-y-1 hover:border-cyber/60 hover:shadow-[0_24px_60px_-24px_rgb(40_161_239/0.6)]"
                >
                  <span className="relative block aspect-video overflow-hidden">
                    <Image
                      src={ytThumb(v.youtubeId)}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-700 ease-cyber group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-ink-0/80 via-ink-0/10 to-transparent" />
                    <span className="absolute inset-0 grid place-items-center">
                      <PlayBadge />
                    </span>
                  </span>
                  <span className="block p-5">
                    {v.label && (
                      <span className="font-tech text-xs font-semibold tracking-[0.2em] text-gold uppercase">{v.label}</span>
                    )}
                    <span className="mt-1 block font-display text-lg font-bold text-white">{v.title}</span>
                    <span className="mt-3 block h-0.5 w-8 bg-gold transition-all duration-500 group-hover:w-16" />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
