import Image from "next/image";

/** Deterministic pseudo-random numbers, so server and client render the same dots. */
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

/** Scattered "particle" dots just inside the rim of the disc, like the reference's dotted halo. */
const DOTS = Array.from({ length: 170 }, (_, i) => {
  const angle = rand(i + 1) * Math.PI * 2;
  const r = 41 + rand(i + 101) * 6.5;
  return {
    cx: +(50 + Math.cos(angle) * r).toFixed(2),
    cy: +(50 + Math.sin(angle) * r).toFixed(2),
    r: +(0.18 + rand(i + 201) * 0.32).toFixed(2),
    o: +(0.25 + rand(i + 301) * 0.65).toFixed(2),
  };
});

/** Ripple rings around the disc: insets as a share of the disc's width (negative = outside it). */
const RIPPLES = [-10, -19, -28, -37, -46, -55];

/**
 * The circle on the right of the home banner: navy disc, dotted halo,
 * a bright rim and fading ripple rings, with the event logo in the middle.
 */
export function HeroEmblem({ logo }: { logo: string }) {
  return (
    <div aria-hidden className="relative aspect-square w-full">
      {RIPPLES.map((inset, i) => (
        <span
          key={inset}
          className="absolute rounded-full border border-cyber-2"
          style={{ inset: `${inset}%`, opacity: 0.32 - i * 0.045 }}
        />
      ))}

      {/* Bright rim */}
      <span className="absolute -inset-[4%] rounded-full border-2 border-cyber shadow-[0_0_28px_rgb(40_161_239/0.45),inset_0_0_28px_rgb(40_161_239/0.3)]" />

      {/* Disc */}
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_42%,#14257f_0%,#0b145a_50%,#060b30_100%)] shadow-[0_30px_120px_-20px_rgb(8_56_159/0.9)]" />

      {/* Dotted halo, slowly turning */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slow">
        {DOTS.map((d, i) => (
          <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill="#7FC8F6" opacity={d.o} />
        ))}
      </svg>

      {/* Event logo */}
      <Image
        src={logo}
        alt=""
        width={764}
        height={400}
        loading="eager"
        sizes="(min-width: 1280px) 360px, 290px"
        className="absolute top-1/2 left-1/2 w-[72%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_6px_24px_rgb(4_7_15/0.6)]"
      />
    </div>
  );
}
