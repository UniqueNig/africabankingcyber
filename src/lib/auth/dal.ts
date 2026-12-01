import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { connectDb } from "../db";
import { AdminUserModel } from "@/models";
import { SESSION_COOKIE, SESSION_DAYS, decryptSession, encryptSession } from "./session";

export async function createSession(user: { id: string; email: string; name: string }) {
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  const token = await encryptSession({
    userId: user.id,
    email: user.email,
    name: user.name,
    expiresAt: expires.toISOString(),
  });
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires,
  });
}

export async function deleteSession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

/**
 * Full check: valid cookie AND the admin account still exists.
 * Call at the top of every admin page, route handler and server action.
 */
export const verifySession = cache(async () => {
  const store = await cookies();
  const session = await decryptSession(store.get(SESSION_COOKIE)?.value);
  if (!session?.userId) redirect("/admin/login");

  await connectDb();
  const exists = await AdminUserModel.exists({ _id: session.userId });
  if (!exists) redirect("/admin/login");

  return { userId: session.userId, email: session.email, name: session.name };
});
