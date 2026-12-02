"use server";

import bcrypt from "bcryptjs";
import { isValidObjectId } from "mongoose";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createSession, deleteSession, verifySession } from "@/lib/auth/dal";
import { REGION_FIELDS, SETTINGS_FIELDS, getCollection } from "@/lib/admin/collections";
import { MODELS } from "@/lib/admin/data";
import { CLOUDINARY_URL, schemaFor, toFieldErrors, type ActionResult } from "@/lib/admin/validation";
import { connectDb } from "@/lib/db";
import { REGION_SLUGS, type RegionSlug } from "@/lib/types";
import { AdminUserModel, RegionalSiteModel, SettingsModel } from "@/models";

/* ------------------------------------------------------------------ */
/* Auth                                                                */
/* ------------------------------------------------------------------ */

// Hash of a random string: compared against when the email is unknown.
const DUMMY_HASH = "$2b$12$SpLmyGQm.6cWzpxmm4vUL.bCyZ87EEtCsZ2L4bCcm1ocdHNZ8lbQu";

/** Build an update without an empty $unset (MongoDB rejects those). */
function updateDoc(set: Record<string, unknown>, unset: Record<string, 1>) {
  return Object.keys(unset).length ? { $set: set, $unset: unset } : { $set: set };
}

const loginSchema = z.object({
  email: z.email("Enter your email address."),
  password: z.string().min(1, "Enter your password."),
});

type LoginResult = ActionResult & { email?: string };

export async function login(_prev: LoginResult | undefined, formData: FormData): Promise<LoginResult> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const parsed = loginSchema.safeParse({ email, password: formData.get("password") });
  // Echo the email back: React resets the form after an action.
  if (!parsed.success) return { ok: false, email, fieldErrors: toFieldErrors(parsed.error) };

  await connectDb();
  const user = await AdminUserModel.findOne({ email: parsed.data.email }).select("+passwordHash").lean();
  // Compare even when the user is missing so response time doesn't reveal valid emails.
  const valid = await bcrypt.compare(
    parsed.data.password,
    user?.passwordHash ?? DUMMY_HASH,
  );
  if (!user || !valid) {
    await new Promise((r) => setTimeout(r, 600));
    return { ok: false, email, message: "Incorrect email or password." };
  }

  await createSession({ id: String(user._id), email: user.email, name: user.name });
  redirect("/admin");
}

export async function logout() {
  await deleteSession();
  redirect("/admin/login");
}

/* ------------------------------------------------------------------ */
/* Collections                                                         */
/* ------------------------------------------------------------------ */

function refresh(key: string) {
  revalidatePath("/");
  // Events feed the regional pages' date and venue; partners, gallery and videos are shared.
  for (const slug of REGION_SLUGS) revalidatePath(`/${slug}`);
  revalidatePath("/admin");
  revalidatePath(`/admin/${key}`);
}

function isDuplicateKey(err: unknown) {
  return typeof err === "object" && err !== null && (err as { code?: number }).code === 11000;
}

export async function saveItem(key: string, id: string | null, data: unknown): Promise<ActionResult> {
  await verifySession();
  const c = getCollection(key);
  if (!c) return { ok: false, message: "Unknown section." };
  if (id && !isValidObjectId(id)) return { ok: false, message: "Invalid item." };

  const parsed = schemaFor(c.fields).safeParse(data);
  if (!parsed.success) return { ok: false, fieldErrors: toFieldErrors(parsed.error), message: "Please fix the highlighted fields." };

  await connectDb();
  const Model = MODELS[c.model];
  const filter = c.fixed ?? {};
  // Optional fields left empty are removed from the document.
  const unset = Object.fromEntries(
    c.fields.filter((f) => parsed.data[f.name] === undefined).map((f) => [f.name, 1 as const]),
  );

  try {
    if (id) {
      const res = await Model.updateOne({ _id: id, ...filter }, updateDoc(parsed.data, unset));
      if (res.matchedCount === 0) return { ok: false, message: "This item no longer exists." };
    } else {
      const last = await Model.findOne(filter).sort({ order: -1 }).select("order").lean<{ order?: number }>();
      await Model.create({ ...parsed.data, ...filter, order: (last?.order ?? 0) + 1 });
    }
  } catch (err) {
    if (isDuplicateKey(err)) return { ok: false, fieldErrors: { slug: "Another item already uses this slug." } };
    console.error("[admin] saveItem", err);
    return { ok: false, message: "Could not save. Please try again." };
  }

  refresh(key);
  return { ok: true, message: `${c.singular} saved.` };
}

export async function bulkAddImages(key: string, urls: string[]): Promise<ActionResult> {
  await verifySession();
  const c = getCollection(key);
  if (!c?.bulkImageField) return { ok: false, message: "Bulk upload isn't available here." };
  const parsed = z.array(z.string().regex(CLOUDINARY_URL)).min(1).max(100).safeParse(urls);
  if (!parsed.success) return { ok: false, message: "Invalid uploads." };

  await connectDb();
  const Model = MODELS[c.model];
  const filter = c.fixed ?? {};
  const last = await Model.findOne(filter).sort({ order: -1 }).select("order").lean<{ order?: number }>();
  const start = (last?.order ?? 0) + 1;
  await Model.insertMany(
    parsed.data.map((url, i) => ({ [c.bulkImageField!]: url, alt: "", ...filter, order: start + i })),
  );
  refresh(key);
  return { ok: true, message: `${parsed.data.length} ${parsed.data.length === 1 ? c.singular.toLowerCase() : "items"} added.` };
}

export async function deleteItem(key: string, id: string): Promise<ActionResult> {
  await verifySession();
  const c = getCollection(key);
  if (!c || !isValidObjectId(id)) return { ok: false, message: "Invalid item." };
  await connectDb();
  await MODELS[c.model].deleteOne({ _id: id, ...(c.fixed ?? {}) });
  refresh(key);
  return { ok: true, message: `${c.singular} deleted.` };
}

/** Swap an item with its neighbour. */
export async function moveItem(key: string, id: string, direction: "up" | "down"): Promise<ActionResult> {
  await verifySession();
  const c = getCollection(key);
  if (!c || !isValidObjectId(id)) return { ok: false, message: "Invalid item." };
  await connectDb();
  const Model = MODELS[c.model];
  const filter = c.fixed ?? {};

  const items = await Model.find(filter).sort({ order: 1, createdAt: 1 }).select("_id").lean<{ _id: unknown }[]>();
  const ids = items.map((d) => String(d._id));
  const from = ids.indexOf(id);
  const to = direction === "up" ? from - 1 : from + 1;
  if (from < 0 || to < 0 || to >= ids.length) return { ok: true };
  [ids[from], ids[to]] = [ids[to], ids[from]];

  // Rewrite orders 1..n so they stay tidy.
  await Model.bulkWrite(ids.map((_id, i) => ({ updateOne: { filter: { _id }, update: { $set: { order: i + 1 } } } })));
  refresh(key);
  return { ok: true };
}

/* ------------------------------------------------------------------ */
/* Site settings                                                       */
/* ------------------------------------------------------------------ */

export async function saveSettings(data: unknown): Promise<ActionResult> {
  await verifySession();
  const fields = SETTINGS_FIELDS.flatMap((s) => s.fields);
  const parsed = schemaFor(fields).safeParse(data);
  if (!parsed.success) return { ok: false, fieldErrors: toFieldErrors(parsed.error), message: "Please fix the highlighted fields." };

  await connectDb();
  const unset = Object.fromEntries(fields.filter((f) => parsed.data[f.name] === undefined).map((f) => [f.name, 1 as const]));
  await SettingsModel.updateOne({ key: "site" }, updateDoc({ key: "site", ...parsed.data }, unset), { upsert: true });
  revalidatePath("/");
  for (const slug of REGION_SLUGS) revalidatePath(`/${slug}`);
  revalidatePath("/admin/settings");
  return { ok: true, message: "Settings saved." };
}

/* ------------------------------------------------------------------ */
/* Regional websites                                                   */
/* ------------------------------------------------------------------ */

export async function saveRegionalSite(slug: string, data: unknown): Promise<ActionResult> {
  await verifySession();
  if (!(REGION_SLUGS as readonly string[]).includes(slug)) return { ok: false, message: "Unknown page." };
  const region = slug as RegionSlug;
  const fields = REGION_FIELDS.flatMap((s) => s.fields);
  const parsed = schemaFor(fields).safeParse(data);
  if (!parsed.success) return { ok: false, fieldErrors: toFieldErrors(parsed.error), message: "Please fix the highlighted fields." };

  await connectDb();
  // Store every field, empty ones as null, so a cleared field stays cleared
  // instead of falling back to the starter text.
  const doc = Object.fromEntries(fields.map((f) => [f.name, parsed.data[f.name] ?? null]));
  await RegionalSiteModel.updateOne({ slug: region }, { $set: { slug: region, ...doc } }, { upsert: true });

  revalidatePath(`/${region}`);
  revalidatePath("/sitemap.xml");
  revalidatePath(`/admin/sites/${slug}`);
  return { ok: true, message: "Page saved." };
}
