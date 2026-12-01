import { SignJWT, jwtVerify } from "jose";

/**
 * Stateless session: a signed JWT in an httpOnly cookie.
 * Kept free of `next/headers` so proxy.ts can import it too.
 */
export const SESSION_COOKIE = "abc_admin_session";
export const SESSION_DAYS = 7;

export type SessionPayload = { userId: string; email: string; name: string; expiresAt: string };

function key() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET must be set to a random string of at least 32 characters.");
  }
  return new TextEncoder().encode(secret);
}

export async function encryptSession(payload: SessionPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DAYS}d`)
    .sign(key());
}

export async function decryptSession(token: string | undefined): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}
