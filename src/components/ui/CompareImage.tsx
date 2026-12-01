"use client";

import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  /** Slowly sweep the divider while the user is not interacting. */
  autoSweep?: boolean;
  /** Start position of the divider, in percent. */
  initial?: number;
  handleSize?: "sm" | "lg";
  className?: string;
};

/**
 * Photo on the left, "cyber scan" duotone of the same photo on the right,
 * with a draggable divider. Mouse users steer it by hovering.
 */
export function CompareImage({
  src,
  alt,
  sizes,
  preload,
  autoSweep = true,
  initial = 50,
  handleSize = "sm",
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const pos = useRef(initial);
  const [ariaPos, setAriaPos] = useState(initial);
  const [active, setActive] = useState(false);
  const dragging = useRef(false);

  // Write the divider position straight to a CSS variable: no React render per frame.
  const setPos = (value: number | ((p: number) => number), announce = true) => {
    const next = typeof value === "function" ? value(pos.current) : value;
    pos.current = Math.min(100, Math.max(0, next));
    ref.current?.style.setProperty("--pos", `${pos.current}%`);
    if (announce) setAriaPos(Math.round(pos.current));
  };

  // Gentle automatic sweep while visible and idle.
  useEffect(() => {
    const el = ref.current;
    if (!autoSweep || active || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let visible = false;
    const start = performance.now();
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const tick = (t: number) => {
      if (visible) setPos(50 + Math.sin((t - start) / 2200) * 22, false);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [autoSweep, active]);

  const setFromPointer = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(((clientX - rect.left) / rect.width) * 100);
  };

  const onPointerDown = (e: PointerEvent) => {
    dragging.current = true;
    setActive(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromPointer(e.clientX);
  };
  const onPointerMove = (e: PointerEvent) => {
    if (dragging.current || e.pointerType === "mouse") {
      setActive(true);
      setFromPointer(e.clientX);
    }
  };
  const onPointerUp = () => {
    dragging.current = false;
  };
  const onKey = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === "ArrowLeft") setPos((p) => p - step);
    else if (e.key === "ArrowRight") setPos((p) => p + step);
    else return;
    e.preventDefault();
    setActive(true);
  };

  const big = handleSize === "lg";

  return (
    <div
      ref={ref}
      className={`relative touch-pan-y overflow-hidden select-none ${className}`}
      style={{ "--pos": `${initial}%` } as CSSProperties}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={() => !dragging.current && setActive(false)}
    >
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" draggable={false} />

      {/* Cyber-scan half */}
      <div className="absolute inset-0" style={{ clipPath: "inset(0 0 0 var(--pos))" }} aria-hidden>
        <Image src={src} alt="" fill sizes={sizes} loading={preload ? "eager" : undefined} className="cyber-scan object-cover" draggable={false} />
        <div className="absolute inset-0 bg-royal/35 mix-blend-color" />
        <div className="bg-cyber-grid absolute inset-0 [mask-image:none] opacity-80" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(127_200_246/0.07)_0_1px,transparent_1px_4px)]" />
      </div>

      {/* Divider + handle */}
      <div className="pointer-events-none absolute inset-y-0" style={{ left: "var(--pos)" }}>
        <div className="absolute inset-y-0 -left-px w-0.5 bg-white/90 shadow-[0_0_18px_2px_rgb(40_161_239/0.9)]" />
        <div
          role="slider"
          tabIndex={0}
          aria-label="Compare photo and cyber view"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={ariaPos}
          onKeyDown={onKey}
          className={`pointer-events-auto absolute top-1/2 grid -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full border-2 border-white bg-ink-1/40 text-white backdrop-blur-sm outline-none focus-visible:ring-4 focus-visible:ring-cyber/60 ${big ? "size-14" : "size-10"}`}
        >
          <ChevronsLeftRight className={big ? "size-6" : "size-4"} />
        </div>
      </div>
    </div>
  );
}
