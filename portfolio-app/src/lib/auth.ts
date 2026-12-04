import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import crypto from "crypto";

const COOKIE_NAME = "devstudio_admin_token";

// In production JWT_SECRET must be set (Vercel → Settings → Environment Variables).
// Without it, admin login is disabled instead of falling back to a guessable key.
function getJwtSecret(): Uint8Array | null {
  const secret = process.env.JWT_SECRET;
  if (secret && secret.length >= 32) return new TextEncoder().encode(secret);
  if (process.env.NODE_ENV !== "production") {
    return new TextEncoder().encode("local-dev-only-secret-not-for-production-use");
  }
  console.error("[auth] JWT_SECRET is missing or shorter than 32 chars — admin login disabled.");
  return null;
}

export interface JWTPayload {
  userId: string;
  email: string;
  name: string;
  role: string;
}

// Format: "scrypt$<saltHex>$<hashHex>" — salted, slow hash.
export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, 64);
  return `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;
}

// Old accounts used an unsalted-style SHA-256; still accepted so you can log in once,
// then the login route upgrades the stored hash to scrypt.
export function isLegacyHash(hash: string): boolean {
  return !hash.startsWith("scrypt$");
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  if (hash.startsWith("scrypt$")) {
    const [, saltHex, hashHex] = hash.split("$");
    if (!saltHex || !hashHex) return false;
    const expected = Buffer.from(hashHex, "hex");
    const actual = crypto.scryptSync(password, Buffer.from(saltHex, "hex"), expected.length);
    return crypto.timingSafeEqual(actual, expected);
  }
  const legacy = Buffer.from(
    crypto.createHash("sha256").update(password + "devstudio_salt_2026").digest("hex")
  );
  const stored = Buffer.from(hash);
  return legacy.length === stored.length && crypto.timingSafeEqual(legacy, stored);
}

export async function signToken(payload: JWTPayload): Promise<string> {
  const secret = getJwtSecret();
  if (!secret) throw new Error("Server auth is not configured.");
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
  const secret = getJwtSecret();
  if (!secret) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as unknown as JWTPayload;
  } catch {
    return null;
  }
}

export async function setAdminSession(user: { id: string; email: string; name: string; role: string }) {
  const token = await signToken({
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  });

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  });
}

export async function getAdminSession(): Promise<JWTPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
