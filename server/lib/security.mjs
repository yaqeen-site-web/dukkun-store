import crypto from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(crypto.scrypt);
const N = 2 ** 15, R = 8, P = 1, KEYLEN = 64;

/* scrypt is the memory-hard hash in Node's standard library (OWASP lists it as
   an accepted choice). argon2id would need a native npm package; see docs. */
export async function hashPassword(pw) {
  const salt = crypto.randomBytes(16);
  const h = await scrypt(pw, salt, KEYLEN, { N, r: R, p: P, maxmem: 128 * 1024 * 1024 });
  return `scrypt$${N}$${R}$${P}$${salt.toString("base64")}$${h.toString("base64")}`;
}
export async function verifyPassword(pw, stored) {
  const [alg, n, r, p, s, h] = String(stored).split("$");
  if (alg !== "scrypt") return false;
  const want = Buffer.from(h, "base64");
  const got = await scrypt(pw, Buffer.from(s, "base64"), want.length, { N: +n, r: +r, p: +p, maxmem: 128 * 1024 * 1024 });
  return crypto.timingSafeEqual(got, want);
}
export const DUMMY_HASH = await hashPassword("dummy-password-for-timing");

export function passwordProblem(pw) {
  if (typeof pw !== "string" || pw.length < 12) return "password_too_short";
  if (pw.length > 200) return "password_too_long";
  if (!/[a-zA-Z]/.test(pw) || !/[0-9]/.test(pw)) return "password_needs_letters_and_digits";
  return null;
}

export const sha256 = (s) => crypto.createHash("sha256").update(s).digest("hex");
export const randomToken = (n = 32) => crypto.randomBytes(n).toString("base64url");
export function safeEq(a, b) {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

/* RFC 6238 TOTP (SHA-1, 6 digits, 30 s) */
const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
export function b32enc(buf) {
  let bits = "", out = "";
  for (const b of buf) bits += b.toString(2).padStart(8, "0");
  for (let i = 0; i < bits.length; i += 5) out += B32[parseInt(bits.slice(i, i + 5).padEnd(5, "0"), 2)];
  return out;
}
export function b32dec(s) {
  let bits = "";
  for (const ch of s.replace(/=+$/, "")) bits += B32.indexOf(ch).toString(2).padStart(5, "0");
  const out = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) out.push(parseInt(bits.slice(i, i + 8), 2));
  return Buffer.from(out);
}
export function totpAt(secret, step) {
  const msg = Buffer.alloc(8); msg.writeBigUInt64BE(BigInt(step));
  const h = crypto.createHmac("sha1", secret).update(msg).digest();
  const o = h[19] & 15;
  const code = (((h[o] & 0x7f) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3]) % 1_000_000;
  return String(code).padStart(6, "0");
}
/* returns the matched step (to block replay) or null */
export function verifyTotp(secretB32, token, lastStep = 0, now = Date.now()) {
  if (!/^\d{6}$/.test(String(token))) return null;
  const secret = b32dec(secretB32), step = Math.floor(now / 30000);
  for (const d of [-1, 0, 1]) if (step + d > lastStep && safeEq(totpAt(secret, step + d), token)) return step + d;
  return null;
}
export const newTotpSecret = () => b32enc(crypto.randomBytes(20));

/* fixed-window rate limiter, in memory (one process). Behind several
   instances this moves to Redis or the CDN/WAF. */
export function makeLimiter() {
  const hits = new Map();
  const timer = setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (v.reset < now) hits.delete(k); }, 60_000);
  timer.unref();
  return function take(key, max, windowMs) {
    const now = Date.now();
    let e = hits.get(key);
    if (!e || e.reset < now) { e = { n: 0, reset: now + windowMs }; hits.set(key, e); }
    e.n++;
    return { ok: e.n <= max, retryAfter: Math.ceil((e.reset - now) / 1000) };
  };
}

export function signWebhook(secret, ts, rawBody) {
  return crypto.createHmac("sha256", secret).update(`${ts}.${rawBody}`).digest("hex");
}
