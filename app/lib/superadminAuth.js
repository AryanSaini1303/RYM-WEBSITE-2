import crypto from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "rym_superadmin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function getSecret() {
  return (
    process.env.SUPERADMIN_SESSION_SECRET ||
    process.env.SUPERADMIN_PASSWORD ||
    ""
  );
}

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function isSuperadminConfigured() {
  return Boolean(
    process.env.SUPERADMIN_EMAIL?.trim() &&
      process.env.SUPERADMIN_PASSWORD?.trim()
  );
}

export function verifySuperadminCredentials(email, password) {
  const expectedEmail = process.env.SUPERADMIN_EMAIL?.trim().toLowerCase() || "";
  const expectedPassword = process.env.SUPERADMIN_PASSWORD || "";
  if (!expectedEmail || !expectedPassword) return false;

  const normalizedInputEmail = String(email || "").trim().toLowerCase();
  const inputPassword = String(password || "");

  return (
    safeEqual(normalizedInputEmail, expectedEmail) &&
    safeEqual(inputPassword, expectedPassword)
  );
}

export function createSessionToken(email) {
  const secret = getSecret();
  if (!secret) {
    throw new Error("Superadmin session secret is not configured.");
  }
  const payload = Buffer.from(
    JSON.stringify({
      email: String(email).trim().toLowerCase(),
      exp: Date.now() + SESSION_TTL_MS,
    })
  ).toString("base64url");

  const sig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");

  return `${payload}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payload, sig] = parts;
  const secret = getSecret();
  if (!secret) return null;

  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");

  if (!safeEqual(sig, expectedSig)) return null;

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    );
    if (!decoded?.email || !decoded?.exp || Date.now() > decoded.exp) {
      return null;
    }
    const expectedEmail = process.env.SUPERADMIN_EMAIL?.trim().toLowerCase() || "";
    if (!safeEqual(decoded.email, expectedEmail)) return null;
    return decoded;
  } catch {
    return null;
  }
}

export async function getSuperadminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
