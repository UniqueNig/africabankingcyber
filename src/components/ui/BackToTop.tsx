"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const R = 22;
const CIRC = 2 * Math.PI * R;

/** Floating button that appears after scrolling; its ring shows how far down the page you are. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const ringRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      // Write the ring straight to the DOM: no React render per scroll event.
      ringRef.current?.setAttribute("stroke-dashoffset", String(CIRC * (1 - progress)));
      setVisible(window.scrollY > 600);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`group fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full bg-ink-1/80 text-white shadow-[0_10px_30px_-8px_rgb(40_161_239/0.6)] backdrop-blur-md transition-all duration-500 ease-cyber hover:bg-cyber sm:right-6 sm:bottom-6 ${
        visible ? "visible translate-y-0 opacity-100" : "invisible translate-y-4 opacity-0"
      }`}
    >
      <svg viewBox="0 0 52 52" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx="26" cy="26" r={R} fill="none" stroke="rgb(127 200 246 / 0.2)" strokeWidth="2" />
        <circle
          ref={ringRef}
          cx="26"
          cy="26"
          r={R}
          fill="none"
          stroke="var(--color-cyber)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={CIRC}
          strokeDashoffset={CIRC}
          className="transition-[stroke] group-hover:stroke-white"
        />
      </svg>
      <ArrowUp className="relative size-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}
