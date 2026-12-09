import { loadConfig } from "../lib/config.mjs";
import { createApp } from "../app.mjs";
import { validateProduct } from "../lib/validate.mjs";
import { hashPassword, newTotpSecret, totpAt, b32dec } from "../lib/security.mjs";

let ipn = 1;
export const freshIp = () => `10.0.${(ipn >> 8) & 255}.${ipn++ & 255}`;
export const SECRET = "x".repeat(40);
export const PW = "correct-horse-9battery";

export async function start(env = {}) {
  const config = loadConfig({ NODE_ENV: "test", WEBHOOK_SECRET: SECRET, ...env });
  const app = createApp(config);
  await new Promise((ok) => app.server.listen(0, "127.0.0.1", ok));
  const base = `http://127.0.0.1:${app.server.address().port}`;
  const ins = app.db.prepare(`INSERT INTO products(id,sku,name,name_en,category,brand,price_cents,old_price_cents,stock,data) VALUES(@id,@sku,@name,@name_en,@category,@brand,@price_cents,@old_price_cents,@stock,@data)`);
  for (const p of [
    { id: "p-one", name: "منتج أول", name_en: "One", category: "electronics", price: 1000, stock: 5, images: ["assets/img/a.svg"] },
    { id: "p-two", name: "منتج ثان", category: "home", price: 300, stock: 50 },
    { id: "p-soldout", name: "منتج منتهي", category: "home", price: 50, stock: 0 },
  ]) ins.run(validateProduct(p));
  const api = async (path, { method = "GET", body, headers = {}, ip = freshIp(), cookie, raw } = {}) => {
    const h = { "x-forwarded-for": ip, ...headers };
    if (body !== undefined && !raw) h["content-type"] = "application/json";
    if (cookie) h.cookie = cookie;
    const r = await fetch(base + path, { method, headers: h, body: raw ?? (body === undefined ? undefined : JSON.stringify(body)) });
    const text = await r.text();
    let json = null; try { json = JSON.parse(text); } catch { /* not json */ }
    return { status: r.status, json, headers: r.headers, text };
  };
  async function addUser(email, role, { totp = role === "admin" } = {}) {
    const secret = totp ? newTotpSecret() : null;
    app.db.prepare("INSERT INTO users(email,pw_hash,role,totp_secret,totp_enabled) VALUES(?,?,?,?,?)").run(email, await hashPassword(PW), role, secret, totp ? 1 : 0);
    return secret;
  }
  /* each login uses a fresh time step so replay protection does not interfere */
  let stepOffset = 0;
  const otp = (secret) => totpAt(b32dec(secret), Math.floor(Date.now() / 30000) + stepOffset++ - 0);
  async function login(email, secret) {
    const body = { email, password: PW };
    if (secret) { const s = Math.floor(Date.now() / 30000); body.otp = totpAt(b32dec(secret), s + (loginStep++ % 2 === 0 ? 0 : 0)); }
    const r = await api("/api/auth/login", { method: "POST", body });
    const cookie = (r.headers.get("set-cookie") || "").split(";")[0];
    return { r, cookie, csrf: r.json?.csrf };
  }
  return { app, api, base, addUser, login, config, close: () => app.close() };
}
let loginStep = 0;
