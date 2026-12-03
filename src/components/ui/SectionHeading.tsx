import { Reveal } from "./Reveal";

type Props = {
  kicker?: string;
  /** Show the kicker under the title instead of above it. */
  kickerBelow?: boolean;
  /** The first word is white, the rest gets the cyber gradient. */
  title: string;
  intro?: string;
  align?: "center" | "left";
  id?: string;
};

export function SectionHeading({ kicker, kickerBelow = false, title, intro, align = "center", id }: Props) {
  const [first, ...rest] = title.split(" ");
  const centered = align === "center";
  const pill = kicker && (
    <p
      className={`${kickerBelow ? "mt-6" : "mb-4"} inline-flex items-center gap-2 rounded-full border border-rule-2 bg-ink-2/60 px-3.5 py-1.5 font-tech text-xs font-semibold tracking-[0.2em] text-cyber-2 uppercase`}
    >
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping-slow rounded-full bg-cyber" />
        <span className="relative inline-flex size-2 rounded-full bg-cyber" />
      </span>
      {kicker}
    </p>
  );
  return (
    <Reveal className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {!kickerBelow && pill}
      <h2
        id={id}
        className="font-display text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
      >
        {first} {rest.length > 0 && <span className="text-gradient-cyber">{rest.join(" ")}</span>}
      </h2>
      <div
        className={`mt-5 h-px w-24 bg-linear-to-r from-transparent via-cyber to-transparent ${centered ? "mx-auto" : ""}`}
      />
      {kickerBelow && pill && <div>{pill}</div>}
      {intro && <p className="mt-5 text-base leading-relaxed text-text-3 sm:text-lg">{intro}</p>}
    </Reveal>
  );
}
