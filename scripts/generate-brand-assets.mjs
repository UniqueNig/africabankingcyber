// Builds favicons, app icons and Open Graph assets from the event logo.
// Usage: npm run brand-assets   (re-run whenever public/brand/logo-main.webp changes)
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const root = path.resolve(".");
const LOGO = path.join(root, "public/brand/logo-main.webp");
const out = (p) => path.join(root, p);

/** Crop the shield + Africa emblem: the first block of opaque columns in the logo. */
async function emblem() {
  const { data, info } = await sharp(LOGO).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const opaque = (x, y) => data[(y * W + x) * 4 + 3] > 40;
  let start = -1;
  let end = -1;
  for (let x = 0; x < W; x++) {
    let any = false;
    for (let y = 0; y < H && !any; y++) any = opaque(x, y);
    if (any && start < 0) start = x;
    if (!any && start >= 0) {
      end = x - 1;
      break;
    }
  }
  let top = H;
  let bottom = 0;
  for (let y = 0; y < H; y++)
    for (let x = start; x <= end; x++)
      if (opaque(x, y)) {
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
  return sharp(LOGO).extract({ left: start, top, width: end - start + 1, height: bottom - top + 1 }).png().toBuffer();
}

/** Emblem centred on a white tile (matches the white logo tile in the header). */
async function tile(mark, size, { scale = 0.78, radius = 0.22 } = {}) {
  const inner = Math.round(size * scale);
  const icon = await sharp(mark).resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  const r = Math.round(size * radius);
  const bg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" ry="${r}" fill="#ffffff"/></svg>`,
  );
  return sharp(bg).composite([{ input: icon, gravity: "center" }]).png().toBuffer();
}

/** ICO file holding PNG-encoded images (supported by every current browser). */
function ico(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  const dir = Buffer.alloc(16 * pngs.length);
  let offset = 6 + dir.length;
  pngs.forEach(({ size, buf }, i) => {
    const o = i * 16;
    dir.writeUInt8(size >= 256 ? 0 : size, o);
    dir.writeUInt8(size >= 256 ? 0 : size, o + 1);
    dir.writeUInt8(0, o + 2);
    dir.writeUInt8(0, o + 3);
    dir.writeUInt16LE(1, o + 4);
    dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(buf.length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  return Buffer.concat([header, dir, ...pngs.map((p) => p.buf)]);
}

const mark = await emblem();
await fs.mkdir(out("public/icons"), { recursive: true });
await fs.mkdir(out("src/assets/og"), { recursive: true });

// App Router icon files
await fs.writeFile(out("src/app/icon.png"), await tile(mark, 512));
await fs.writeFile(out("src/app/apple-icon.png"), await tile(mark, 180, { scale: 0.74, radius: 0 }));
await fs.writeFile(
  out("src/app/favicon.ico"),
  ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await tile(mark, size, { scale: 0.86, radius: 0.2 }) })))),
);

// Web app manifest icons (maskable keeps the emblem inside the 80% safe zone)
await fs.writeFile(out("public/icons/icon-192.png"), await tile(mark, 192));
await fs.writeFile(out("public/icons/icon-512.png"), await tile(mark, 512));
await fs.writeFile(out("public/icons/icon-maskable-512.png"), await tile(mark, 512, { scale: 0.6, radius: 0 }));

// Open Graph image inputs (the OG renderer reads PNG/JPEG, not WebP)
await sharp(LOGO).resize({ height: 240 }).png().toFile(out("src/assets/og/logo.png"));
await sharp(mark).resize(360, 360, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(out("src/assets/og/emblem.png"));

// Regional logos for the regional pages' link previews
for (const [slug, file] of [["west-africa", "logo-nigeria"], ["south-africa", "logo-south-africa"], ["east-africa", "logo-kenya"]]) {
  await sharp(path.join(root, "public/brand", `${file}.webp`)).resize({ height: 240 }).png().toFile(out(`src/assets/og/logo-${slug}.png`));
}

console.log("Brand assets written: favicon.ico, icon.png, apple-icon.png, public/icons/*, src/assets/og/*");
