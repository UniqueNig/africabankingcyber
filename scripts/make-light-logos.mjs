// Builds the light ("on navy") logo variants used in the banner circle.
// Usage: npm run light-logos   (re-run when a logo in public/brand changes)
//
// For each logo: the white background becomes transparent, the navy wording
// turns white and the teal wording is brightened. The Africa map keeps its colours.
// Replace these with the client's own white logos when they arrive.
import sharp from "sharp";
import path from "node:path";

const root = path.resolve(".");
const LOGOS = ["logo-main", "logo-nigeria", "logo-south-africa", "logo-kenya"];

// All four logos share the layout: map on the left (x < ~385 at 400px tall), wording on the right.
const TEXT_X = 392; // everything right of this is wording
const MAP_EDGE_X = 362; // between MAP_EDGE_X and TEXT_X, only the top rows (above the Horn of Africa) are wording

async function lighten(name) {
  const input = path.join(root, "public/brand", `${name}.webp`);
  const { data, info } = await sharp(input).resize({ height: 400 }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width;

  for (let i = 0; i < data.length; i += 4) {
    const p = i / 4;
    const x = p % W;
    const y = Math.floor(p / W);
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];

    // White background → transparent, with soft anti-aliased edges.
    const light = Math.min(r, g, b);
    if (light > 244) {
      data[i + 3] = 0;
      continue;
    }
    if (light > 200) data[i + 3] = Math.round(data[i + 3] * ((244 - light) / 44));

    if (x < MAP_EDGE_X) continue;
    const teal = g > r + 30 && g >= b - 25 && g > 90;
    if (teal) {
      if (x >= TEXT_X || (y > 160 && y < 262)) {
        data[i] = Math.min(255, r * 0.6 + 90);
        data[i + 1] = Math.min(255, g * 0.6 + 120);
        data[i + 2] = Math.min(255, b * 0.6 + 125);
      }
    } else if (x >= TEXT_X || y < 135) {
      data[i] = data[i + 1] = data[i + 2] = 255;
    }
  }

  const out = path.join(root, "public/brand", `${name}-light.webp`);
  await sharp(data, { raw: info }).webp({ quality: 90, alphaQuality: 100 }).toFile(out);
  return out;
}

for (const name of LOGOS) console.log("written", path.relative(root, await lighten(name)));
