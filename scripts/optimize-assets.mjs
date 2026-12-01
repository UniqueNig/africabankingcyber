// Converts the client's raw files (Drive folder) into web-ready images in /public.
// Usage: node scripts/optimize-assets.mjs "<path to extracted drive folder>"
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const src = process.argv[2];
if (!src) {
  console.error("Pass the extracted Drive folder as the first argument.");
  process.exit(1);
}
const pub = path.resolve("public");
const opts = { limitInputPixels: false };

const LOGOS = [
  // [source, output name]
  ["x_event_logo/EVENT LOGO/PNG AFrica Cyber.png", "brand/logo-main"],
  ["x_event_logo/EVENT LOGO/image_6595e2ee.jpg", "brand/logo-nigeria"],
  ["x_event_logo/EVENT LOGO/image_60ca2d2e.jpg", "brand/logo-south-africa"],
  ["x_event_logo/EVENT LOGO/image_fd883324.jpg", "brand/logo-kenya"],
];

const PARTNERS = [
  ["CAST.jpeg", "cast"],
  ["Citdta.png", "citdta"],
  ["Cognit-Dx.png", "cognit-dx"],
  ["FASYL.png", "fasyl"],
  ["Future-Foresight-1024x354.png", "future-foresight"],
  ["GBB.png", "gbb"],
  ["INQ-logo-12.png", "inq"],
  ["Kregence Logo/Kregence Logo black.png", "kregence"],
  ["ms/MSFT_logo_rgb_C-Gray.png", "microsoft"],
  ["Rack-Centre-1024x341.png", "rack-centre"],
  ["Speedvibe.jpg", "speedvibe"],
  ["Stratagem.jpg", "stratagem"],
  ["TigerLogic.jpeg", "tigerlogic"],
  ["Unicloud.png", "unicloud"],
  ["Vert-Idee (1).png", "vert-idee"],
  ["Zoho-logo.png", "zoho"],
].map(([f, n]) => [`x_past_partners/PAST EVENT PARTNERS LOGO/${f}`, `partners/${n}`]);

const MEDIA = [
  ["aipr/AIPressRoom_logo/AIPressRoom_800_250_transparent.png", "ai-pressroom"],
  ["GOGETSPT/gogetgpt.png", "gogetgpt"],
  ["IT PULSE LOGO.jpg", "it-pulse"],
  ["Ravenewsonline Logo.png", "ravenews-online"],
  ["StartUpNews.png", "startup-news"],
  ["TechGyantLogo07.jpg", "techgyant"],
  ["TechX Logo/TechX.png", "techx"],
  ["Ttimes of AI.png", "times-of-ai"],
].map(([f, n]) => [`x_media_partners/${f}`, `media/${n}`]);

async function logo([from, to], height = 240) {
  const out = path.join(pub, `${to}.webp`);
  await fs.mkdir(path.dirname(out), { recursive: true });
  await sharp(path.join(src, from), opts)
    .trim({ threshold: 12 })
    .resize({ height, width: height * 5, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 90, alphaQuality: 100 })
    .toFile(out);
  console.log("logo  ", to);
}

async function gallery() {
  const dir = path.join(src, "x_gallery/Past Event Pictures - Gallery");
  const files = (await fs.readdir(dir)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
  await fs.mkdir(path.join(pub, "gallery"), { recursive: true });
  let i = 1;
  for (const f of files) {
    const name = `event-${String(i++).padStart(2, "0")}`;
    await sharp(path.join(dir, f), opts)
      .rotate()
      .resize({ width: 1920, height: 1280, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(path.join(pub, "gallery", `${name}.webp`));
    console.log("photo ", f, "->", name);
  }
}

for (const l of LOGOS) await logo(l, 400);
for (const l of [...PARTNERS, ...MEDIA]) await logo(l);
await gallery();
