/* eslint-disable @next/next/no-img-element -- ImageResponse (Satori) renders plain <img>; next/image does not apply here. */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/**
 * Shared renderer for opengraph-image and twitter-image (1200×630).
 * No photo and few smooth gradients on purpose: they keep the PNG near 250 KB,
 * under the ~300 KB WhatsApp and LinkedIn previews accept.
 */
export const ogSize = { width: 1200, height: 630 };
export const ogAlt =
  "Africa Banking Cyber-AI & Resilience Summit — Lagos, Johannesburg and Nairobi. Organised by OLAK Events.";

const asset = (p: string) => readFile(join(process.cwd(), "src/assets", p));

type OgOptions = {
  /** Line above the title (cities, or region and date). */
  eyebrow?: string[];
  subtitle?: string;
  /** PNG in src/assets/og, with its size at 110px tall. */
  logo?: { file: string; width: number };
};

export async function renderOgImage({
  eyebrow = ["Lagos", "Johannesburg", "Nairobi"],
  subtitle = "Banking, cybersecurity and AI leaders securing Africa's financial future.",
  logo: logoOpt = { file: "logo.png", width: 210 },
}: OgOptions = {}) {
  const [display900, display800, text500, tech600, logo, emblem] = await Promise.all([
    asset("fonts/red-hat-display-latin-900-normal.woff"),
    asset("fonts/red-hat-display-latin-800-normal.woff"),
    asset("fonts/red-hat-text-latin-500-normal.woff"),
    asset("fonts/chakra-petch-latin-600-normal.woff"),
    asset(`og/${logoOpt.file}`),
    asset("og/emblem.png"),
  ]);
  // Regional images carry more text (three-part eyebrow, long strapline): tighten the type.
  const compact = subtitle.length > 80 || eyebrow.join("").length > 28;
  const png = (buf: Buffer) => `data:image/png;base64,${buf.toString("base64")}`;
  const dot = { width: 8, height: 8, borderRadius: 8, background: "#D4A94E", margin: "0 16px", display: "flex" } as const;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#070B18",
        }}
      >
        {/* Glow behind the emblem */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            background: "radial-gradient(400px 400px at 82% 50%, rgba(8,56,159,0.8), rgba(8,56,159,0) 70%)",
          }}
        />
        {/* Grid */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(to right, rgba(127,200,246,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(127,200,246,0.07) 1px, transparent 1px)",
            backgroundSize: "100px 100px",
          }}
        />
        {/* Brand stripe */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, display: "flex", background: "linear-gradient(90deg, #28A1EF, #2A9AA5, #D4A94E)" }} />

        {/* Orbit rings + emblem */}
        <div style={{ position: "absolute", right: 40, top: 95, width: 440, height: 440, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, borderRadius: 440, border: "2px solid rgba(127,200,246,0.3)", display: "flex" }} />
          <div style={{ position: "absolute", top: 52, left: 52, right: 52, bottom: 52, borderRadius: 440, border: "2px solid rgba(40,161,239,0.3)", display: "flex" }} />
          <div style={{ position: "absolute", top: 104, left: 104, right: 104, bottom: 104, borderRadius: 440, border: "2px solid rgba(127,200,246,0.22)", display: "flex" }} />
          <div style={{ position: "absolute", top: -7, left: 213, width: 14, height: 14, borderRadius: 14, background: "#28A1EF", boxShadow: "0 0 18px 6px rgba(40,161,239,0.8)", display: "flex" }} />
          <div style={{ position: "absolute", bottom: 96, right: 44, width: 12, height: 12, borderRadius: 12, background: "#D4A94E", boxShadow: "0 0 16px 5px rgba(212,169,78,0.7)", display: "flex" }} />
          <div style={{ width: 236, height: 236, borderRadius: 236, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 10px rgba(7,11,24,0.6), 0 0 0 11px rgba(40,161,239,0.5), 0 30px 90px rgba(40,161,239,0.55)" }}>
            <img src={png(emblem)} width={180} height={180} alt="" />
          </div>
        </div>

        {/* Copy */}
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "54px 64px 56px", width: 760 }}>
          <div style={{ display: "flex" }}>
            <div style={{ display: "flex", background: "#ffffff", borderRadius: 18, padding: "10px 16px", boxShadow: "0 0 36px rgba(40,161,239,0.55)" }}>
              <img src={png(logo)} width={logoOpt.width} height={110} alt="" />
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", fontFamily: "Chakra Petch", fontSize: compact ? 18 : 22, letterSpacing: compact ? 3 : 5, color: "#7FC8F6", textTransform: "uppercase", whiteSpace: "nowrap" }}>
              <div style={{ width: 40, height: 2, background: "#28A1EF", marginRight: 16, display: "flex" }} />
              {eyebrow.flatMap((item, i) => (i === 0 ? [<span key={item} style={{ flexShrink: 0 }}>{item}</span>] : [<div key={`d${i}`} style={dot} />, <span key={item} style={{ flexShrink: 0 }}>{item}</span>]))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", marginTop: 16, fontFamily: "Red Hat Display", fontWeight: 900, fontSize: compact ? 54 : 64, lineHeight: 1.05, letterSpacing: -1.5, color: "#ffffff" }}>
              {["Africa", "Banking", "Cyber-AI", "&", "Resilience", "Summit"].map((w) => (
                <span key={w} style={{ marginRight: 18, color: w === "Cyber-AI" ? "#28A1EF" : "#ffffff" }}>
                  {w}
                </span>
              ))}
            </div>
            <div style={{ display: "flex", marginTop: compact ? 14 : 20, fontFamily: "Red Hat Text", fontSize: compact ? 22 : 25, lineHeight: 1.4, color: "#C7D1E6" }}>
              {subtitle}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", fontFamily: "Red Hat Display", fontWeight: 800, fontSize: 22, color: "#93A1C0" }}>
            Organised by&nbsp;<span style={{ color: "#ffffff" }}>OLAK Events Group</span>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Red Hat Display", data: display900, weight: 900, style: "normal" },
        { name: "Red Hat Display", data: display800, weight: 800, style: "normal" },
        { name: "Red Hat Text", data: text500, weight: 500, style: "normal" },
        { name: "Chakra Petch", data: tech600, weight: 600, style: "normal" },
      ],
    },
  );
}
