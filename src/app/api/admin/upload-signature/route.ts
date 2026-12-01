import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { verifySession } from "@/lib/auth/dal";

const body = z.object({ folder: z.string().regex(/^[a-z0-9-]{1,40}$/) });

/**
 * Signs a direct browser → Cloudinary upload. The file itself never passes
 * through this server (Vercel caps request bodies at 4.5 MB).
 */
export async function POST(req: Request) {
  await verifySession();

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json(
      { error: "Image uploads aren't set up yet. Add the Cloudinary keys, or paste an image link instead." },
      { status: 503 },
    );
  }

  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid folder." }, { status: 400 });

  const params = {
    folder: `africabankingcyber/${parsed.data.folder}`,
    timestamp: Math.floor(Date.now() / 1000),
  };
  // Cloudinary signature: sorted "key=value" pairs joined by "&", plus the secret, SHA-1.
  const toSign = Object.entries(params)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join("&");
  const signature = createHash("sha1").update(toSign + apiSecret).digest("hex");

  return NextResponse.json({ ...params, signature, apiKey, cloudName });
}
