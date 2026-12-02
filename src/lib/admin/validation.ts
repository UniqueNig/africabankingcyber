import "server-only";
import { z } from "zod";
import type { Field } from "./collections";

/**
 * Accepts a site path ("/gallery/x.webp") or a Cloudinary URL. Other hosts
 * are refused because next/image only serves allow-listed domains.
 */
export const CLOUDINARY_URL = /^https:\/\/res\.cloudinary\.com\/\S+$/;
const imageRef = z
  .string()
  .trim()
  .refine(
    (v) => /^\/[\w\-./]+$/.test(v) || CLOUDINARY_URL.test(v),
    "Upload the image here (links from other websites aren't supported).",
  );

const emptyToUndefined = (v: unknown) => (typeof v === "string" && v.trim() === "" ? undefined : v);

/** Pull the 11-character ID out of any YouTube link (or accept a bare ID). */
export function parseYouTubeId(input: string) {
  const v = input.trim();
  if (/^[\w-]{11}$/.test(v)) return v;
  const m = v.match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
  return m?.[1] ?? null;
}

function fieldSchema(f: Field): z.ZodType {
  let s: z.ZodType;
  switch (f.type) {
    case "url":
      s = z.string().trim().regex(/^https?:\/\/\S+$/, "Enter a full link starting with https://");
      break;
    case "email":
      s = z.email("Enter a valid email address.");
      break;
    case "number":
      s = z.coerce.number();
      break;
    case "date":
      s = z.iso.date("Pick a valid date.");
      break;
    case "select":
      s = z.enum((f.options ?? []).map((o) => o.value) as [string, ...string[]]);
      break;
    case "image":
      s = imageRef;
      break;
    case "images":
      s = z.array(imageRef).min(f.required ? 1 : 0, "Add at least one image.");
      break;
    case "paragraphs":
      s = z
        .array(z.string().trim())
        .transform((a) => a.filter(Boolean))
        .refine((a) => !f.required || a.length > 0, "Add at least one paragraph.");
      break;
    case "links":
      s = z
        .array(
          z.object({
            label: z.string().trim().min(1, "Add a label."),
            url: z.string().trim().regex(/^https?:\/\/\S+$/, "Enter a full link starting with https://"),
          }),
        )
        .default([]);
      break;
    default:
      s = z.string().trim().max(2000);
  }

  // Field-specific rules
  if (f.name === "slug") {
    s = z.string().trim().toLowerCase().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and dashes.");
  }
  if (f.name === "youtubeId") {
    s = z
      .string()
      .transform((v, ctx) => {
        const id = parseYouTubeId(v);
        if (!id) ctx.addIssue({ code: "custom", message: "Paste a YouTube link or 11-character video ID." });
        return id ?? "";
      });
  }

  const isList = f.type === "images" || f.type === "paragraphs" || f.type === "links";
  if (isList) return s;
  if (f.required) {
    const present = z.any().refine((v) => v !== undefined, `${f.label} is required.`);
    return z.preprocess(emptyToUndefined, present.pipe(s));
  }
  return z.preprocess(emptyToUndefined, s.optional());
}

export function schemaFor(fields: Field[]) {
  return z.object(Object.fromEntries(fields.map((f) => [f.name, fieldSchema(f)])));
}

export type ActionResult = {
  ok: boolean;
  message?: string;
  fieldErrors?: Record<string, string>;
};

export function toFieldErrors(err: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of err.issues) {
    const key = String(issue.path[0] ?? "_");
    out[key] ??= issue.message;
  }
  return out;
}
