"use client";

import { X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type Ctx = { open: (youtubeId: string, title: string) => void };
const VideoModalContext = createContext<Ctx | null>(null);

export function useVideoModal() {
  const ctx = useContext(VideoModalContext);
  if (!ctx) throw new Error("useVideoModal must be used inside <VideoModalProvider>");
  return ctx;
}

/** One shared YouTube player dialog for the videos and testimonials sections. */
export function VideoModalProvider({ children }: { children: ReactNode }) {
  const [video, setVideo] = useState<{ id: string; title: string } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = useCallback((id: string, title: string) => setVideo({ id, title }), []);
  const close = useCallback(() => setVideo(null), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (video && !dialog.open) dialog.showModal();
    if (!video && dialog.open) dialog.close();
  }, [video]);

  return (
    <VideoModalContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={video?.title ?? "Video player"}
        className="m-auto w-[min(92vw,1100px)] overflow-visible bg-transparent p-0 backdrop:bg-ink-0/85 backdrop:backdrop-blur-sm"
      >
        {video && (
          <div className="relative">
            <button
              type="button"
              onClick={close}
              aria-label="Close video"
              className="absolute -top-12 right-0 grid size-10 place-items-center rounded-full border border-rule-2 bg-ink-2 text-white transition hover:border-cyber hover:text-cyber"
            >
              <X className="size-5" />
            </button>
            <div className="aspect-video overflow-hidden rounded-2xl border border-rule-2 bg-black shadow-[0_0_80px_-10px_rgb(40_161_239/0.5)]">
              <iframe
                className="size-full"
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </dialog>
    </VideoModalContext.Provider>
  );
}
