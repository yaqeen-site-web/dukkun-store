import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { start, SECRET } from "./helpers.mjs";
import { signWebhook } from "../lib/security.mjs";
import { loadConfig } from "../lib/config.mjs";
import { createApp } from "../app.mjs";
import { backup } from "../scripts/backup.mjs";
import { restoreCheck } from "../scripts/restore-check.mjs";

let s, number, total;
before(async () => {
  s = await start();
  const r = await s.api("/api/orders", { method: "POST", body: { items: [{ id: "p-two", qty: 1 }], customer_name: "Hook Test", phone: "01212345678", governorate: "Cairo", address: "9 Hook Lane", payment_method: "instapay" } });
  number = r.json.order.number; total = r.json.order.total;
});
after(() => s.close());

const hook = (obj, { secret = SECRET, ts = Math.floor(Date.now() / 1000) } = {}) => {
  const raw = JSON.stringify(obj);
  return s.api("/api/webhooks/payment", { method: "POST", raw, headers: { "content-type": "application/json", "x-timestamp": String(ts), "x-signature": signWebhook(secret, ts, raw) } });
};

test("webhook with a valid signature marks the order paid", async () => {
  const r = await hook({ event_id: "evt-1", type: "payment.succeeded", order_number: number, amount: total });
  assert.equal(r.status, 200); assert.equal(r.json.outcome, "applied");
  assert.equal(s.app.db.prepare("SELECT payment_status FROM orders WHERE number=?").get(number).payment_status, "paid");
});
test("webhook replay with the same event id changes nothing", async () => {
  const r = await hook({ event_id: "evt-1", type: "payment.succeeded", order_number: number, amount: total });
  assert.equal(r.status, 200); assert.equal(r.json.duplicate, true);
});
test("forged signature, wrong secret, missing headers and stale timestamp are rejected", async () => {
  const body = { event_id: "evt-2", type: "payment.succeeded", order_number: number, amount: total };
  assert.equal((await hook(body, { secret: "y".repeat(40) })).status, 401);
  assert.equal((await hook(body, { ts: Math.floor(Date.now() / 1000) - 3600 })).status, 401);
  assert.equal((await s.api("/api/webhooks/payment", { method: "POST", raw: JSON.stringify(body) })).status, 401);
  const raw = JSON.stringify(body), ts = Math.floor(Date.now() / 1000);
  const tampered = await s.api("/api/webhooks/payment", { method: "POST", raw: raw.replace(String(total), "1"), headers: { "x-timestamp": String(ts), "x-signature": signWebhook(SECRET, ts, raw) } });
  assert.equal(tampered.status, 401);
  assert.equal(s.app.db.prepare("SELECT count(*) AS n FROM webhook_events WHERE event_id='evt-2'").get().n, 0);
});
test("wrong amount is recorded as a mismatch and does not mark paid", async () => {
  const r = await s.api("/api/orders", { method: "POST", body: { items: [{ id: "p-two", qty: 1 }], customer_name: "Amount Test", phone: "01212345678", governorate: "Cairo", address: "9 Hook Lane", payment_method: "instapay" } });
  const h = await hook({ event_id: "evt-3", type: "payment.succeeded", order_number: r.json.order.number, amount: 1 });
  assert.equal(h.json.outcome, "amount_mismatch");
  assert.equal(s.app.db.prepare("SELECT payment_status FROM orders WHERE number=?").get(r.json.order.number).payment_status, "awaiting_transfer");
});
test("webhook refuses everything when no secret is configured", async () => {
  const t = await start({ WEBHOOK_SECRET: "" });
  const r = await t.api("/api/webhooks/payment", { method: "POST", raw: "{}", headers: { "x-timestamp": "1", "x-signature": "a" } });
  assert.equal(r.status, 503); await t.close();
});
test("production refuses to boot without a strong webhook secret", () => {
  assert.throws(() => loadConfig({ NODE_ENV: "production" }), /WEBHOOK_SECRET/);
  assert.ok(loadConfig({ NODE_ENV: "production", WEBHOOK_SECRET: "z".repeat(32) }).cookieSecure);
});

test("security headers on every response; HSTS in production", async () => {
  const r = await s.api("/api/health");
  assert.equal(r.headers.get("x-content-type-options"), "nosniff");
  assert.equal(r.headers.get("x-frame-options"), "DENY");
  assert.match(r.headers.get("content-security-policy"), /default-src 'none'/);
  assert.equal(r.headers.get("cache-control"), "no-store");
  const p = createApp(loadConfig({ NODE_ENV: "production", WEBHOOK_SECRET: "z".repeat(32), DB_PATH: ":memory:" }));
  await new Promise((ok) => p.server.listen(0, "127.0.0.1", ok));
  const pr = await fetch(`http://127.0.0.1:${p.server.address().port}/api/health`);
  assert.match(pr.headers.get("strict-transport-security"), /max-age=63072000/);
  await p.close();
});
test("CORS: only listed origins get access headers; admin routes get none", async () => {
  const t = await start({ ALLOWED_ORIGINS: "https://shop.example" });
  const ok = await t.api("/api/products", { headers: { origin: "https://shop.example" } });
  assert.equal(ok.headers.get("access-control-allow-origin"), "https://shop.example");
  const no = await t.api("/api/products", { headers: { origin: "https://evil.example" } });
  assert.equal(no.headers.get("access-control-allow-origin"), null);
  const adm = await t.api("/api/admin/orders", { headers: { origin: "https://shop.example" } });
  assert.equal(adm.headers.get("access-control-allow-origin"), null);
  await t.close();
});
test("oversized bodies and unknown routes are handled", async () => {
  const n = s.app.db.prepare("SELECT count(*) AS n FROM orders").get().n;
  const big = await s.api("/api/orders", { method: "POST", raw: JSON.stringify({ x: "a".repeat(200000) }), headers: { "content-type": "application/json" } }).catch(() => ({ status: "connection closed" }));
  assert.ok(big.status === 413 || big.status === "connection closed");
  assert.equal(s.app.db.prepare("SELECT count(*) AS n FROM orders").get().n, n);
  assert.equal((await s.api("/api/nope")).status, 404);
  assert.equal((await s.api("/api/health", { method: "DELETE" })).status, 405);
});

test("backup is integrity-checked and restore-check proves it is usable", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "dk-"));
  const dbFile = path.join(dir, "live.db");
  const cfg = loadConfig({ NODE_ENV: "test", DB_PATH: dbFile, BACKUP_DIR: path.join(dir, "bk"), BACKUP_KEEP: "2" });
  const a = createApp(cfg);
  a.db.prepare("INSERT INTO products(id,name,category,price_cents,stock) VALUES('bk-one','x y','home',100,1)").run();
  backup(cfg);
  a.db.prepare("INSERT INTO products(id,name,category,price_cents,stock) VALUES('bk-two','x y','home',100,1)").run();
  const f2 = backup(cfg);
  assert.ok(fs.existsSync(f2));
  const rc = restoreCheck(cfg);
  assert.equal(rc.integrity, "ok");
  assert.equal(rc.counts.products.backup, 2); assert.equal(rc.counts.products.live, 2);
  backup(cfg); backup(cfg);
  assert.equal(fs.readdirSync(cfg.backupDir).length, 2, "retention keeps only BACKUP_KEEP files");
  a.server.close(); a.db.close();
});

test("all three storefront catalogues pass the server's product validator", async () => {
  const { readStorefrontCatalog } = await import("../lib/catalog-source.mjs");
  const { validateProduct } = await import("../lib/validate.mjs");
  for (const dir of ["..", "../dar", "../parts"]) {
    const file = path.resolve(import.meta.dirname, "..", dir, "assets/js/catalog.js");
    if (!fs.existsSync(file)) continue;
    const rows = readStorefrontCatalog(file);
    assert.ok(rows.length >= 6, dir);
    rows.forEach((r, i) => validateProduct(r, i + 1));
  }
});
