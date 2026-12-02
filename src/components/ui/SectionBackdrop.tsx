import Image from "next/image";

type Props = {
  /**
   * photo — event photo toned into the navy with a dark veil (3 sections, like the reference)
   * base  — #070B18 with a soft glow
   * alt   — #0B1230 band with drifting grid and glow, so sections read as separate bands
   * deep  — #04070F
   */
  variant: "photo" | "base" | "alt" | "deep";
  image?: string;
  /** Where the text sits on a photo section: the veil is darkest there. */
  veil?: "left" | "center";
  /** Corner for the radial glow. */
  glow?: "left" | "right" | "none";
  grid?: boolean;
};

const GLOW = {
  left: "radial-gradient(800px 600px at 12% 30%, rgb(8 56 159 / 0.38), transparent 70%)",
  right: "radial-gradient(900px 700px at 85% 45%, rgb(8 56 159 / 0.38), transparent 70%)",
  none: "none",
};

/** Section background layers. Put it first inside a `relative isolate` section. */
export function SectionBackdrop({ variant, image, veil = "left", glow = "right", grid = false }: Props) {
  if (variant === "photo" && image) {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-ink-2">
        {/* Photo, greyscale, then coloured navy: same result as the reference's luminosity blend */}
        <Image src={image} alt="" fill sizes="100vw" className="object-cover grayscale" />
        <div className="absolute inset-0 bg-ink-2 mix-blend-color" />
        <div className="absolute inset-0 bg-royal/20 mix-blend-soft-light" />
        {/* Veil */}
        <div
          className="absolute inset-0"
          style={{
            background:
              veil === "left"
                ? "linear-gradient(90deg, rgb(7 11 24 / 0.95) 0%, rgb(7 11 24 / 0.82) 42%, rgb(7 11 24 / 0.55) 100%), linear-gradient(180deg, rgb(7 11 24 / 0.55), rgb(7 11 24 / 0) 30%, rgb(7 11 24 / 0) 70%, rgb(7 11 24 / 0.8))"
                : "linear-gradient(180deg, rgb(7 11 24 / 0.88), rgb(7 11 24 / 0.66) 50%, rgb(7 11 24 / 0.9))",
          }}
        />
        {/* Scan lines + hairlines at the edges */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(127_200_246/0.035)_0_1px,transparent_1px_4px)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyber/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-cyber/40 to-transparent" />
      </div>
    );
  }

  const bg = { base: "bg-ink-1", alt: "bg-ink-2", deep: "bg-ink-0", photo: "bg-ink-2" }[variant];
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${bg}`}>
      <div className="absolute inset-0" style={{ background: GLOW[glow] }} />
      {grid && <div className="bg-cyber-grid absolute -inset-14 animate-grid-drift" />}
      {variant === "alt" && (
        <>
          <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-rule-2 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-rule-2 to-transparent" />
        </>
      )}
    </div>
  );
}

/** Concentric rings with a dot travelling round the outer ring (reference: "Event in Numbers"). */
export function OrbitRings({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      <div className="relative size-full">
        {[0, 14, 28].map((inset, i) => (
          <span
            key={inset}
            className="absolute rounded-full border border-cyber-2/20"
            style={{ inset: `${inset}%`, opacity: 1 - i * 0.2 }}
          />
        ))}
        <span className="absolute inset-[14%] rounded-full border border-dashed border-cyber/25 animate-spin-slow [animation-direction:reverse]" />
        <span className="absolute inset-0 animate-spin-slow [animation-duration:28s]">
          <span className="absolute top-0 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyber shadow-[0_0_14px_3px_rgb(40_161_239/0.9)]" />
        </span>
        <span className="absolute inset-[28%] animate-spin-slow [animation-duration:18s] [animation-direction:reverse]">
          <span className="absolute top-1/2 right-0 size-2 translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_12px_2px_rgb(212_169_78/0.8)]" />
        </span>
      </div>
    </div>
  );
}
