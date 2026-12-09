import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { start, PW } from "./helpers.mjs";
import { totpAt, b32dec, verifyTotp, hashPassword, verifyPassword, passwordProblem } from "../lib/security.mjs";

let s, adminSecret;
before(async () => {
  s = await start();
  adminSecret = await s.addUser("admin@example.test", "admin");
  await s.addUser("staff@example.test", "staff", { totp: false });
});
after(() => s.close());
const otpNow = (secret, d = 0) => totpAt(b32dec(secret), Math.floor(Date.now() / 30000) + d);

test("TOTP matches the RFC 6238 test vector and blocks replay", () => {
  const rfc = Buffer.from("12345678901234567890");
  assert.equal(totpAt(rfc, 1), "287082");
  assert.equal(totpAt(rfc, 37037036), "081804");
  const sec = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ";
  const step = verifyTotp(sec, totpAt(b32dec(sec), Math.floor(Date.now() / 30000)), 0);
  assert.ok(step);
  assert.equal(verifyTotp(sec, totpAt(b32dec(sec), step), step), null);
  assert.equal(verifyTotp(sec, "000000", 0), null);
  assert.equal(verifyTotp(sec, "abc", 0), null);
});

test("passwords are salted scrypt hashes and policy is enforced", async () => {
  const a = await hashPassword(PW), b = await hashPassword(PW);
  assert.notEqual(a, b);
  assert.ok(a.startsWith("scrypt$"));
  assert.ok(await verifyPassword(PW, a));
  assert.ok(!(await verifyPassword(PW + "x", a)));
  assert.equal(passwordProblem("short1"), "password_too_short");
  assert.equal(passwordProblem("onlyletterslongenough"), "password_needs_letters_and_digits");
  assert.equal(passwordProblem(PW), null);
});

test("no password or secret is stored in clear text", () => {
  const row = s.app.db.prepare("SELECT pw_hash FROM users WHERE email='admin@example.test'").get();
  assert.ok(!row.pw_hash.includes(PW));
});

test("admin login requires password AND a valid 2FA code", async () => {
  const noOtp = await s.api("/api/auth/login", { method: "POST", body: { email: "admin@example.test", password: PW } });
  assert.equal(noOtp.status, 401); assert.equal(noOtp.json.error, "otp_required");
  const badOtp = await s.api("/api/auth/login", { method: "POST", body: { email: "admin@example.test", password: PW, otp: "000000" } });
  assert.equal(badOtp.status, 401);
  const wrongPw = await s.api("/api/auth/login", { method: "POST", body: { email: "admin@example.test", password: "wrong-password-1", otp: otpNow(adminSecret) } });
  assert.equal(wrongPw.status, 401);
  const ok = await s.api("/api/auth/login", { method: "POST", body: { email: "admin@example.test", password: PW, otp: otpNow(adminSecret) } });
  assert.equal(ok.status, 200);
  const sc = ok.headers.get("set-cookie");
  assert.match(sc, /HttpOnly/); assert.match(sc, /SameSite=Strict/);
  assert.equal(ok.json.user.role, "admin");
});

test("same 2FA code cannot be used twice", async () => {
  const code = otpNow(adminSecret, 1);
  const a = await s.api("/api/auth/login", { method: "POST", body: { email: "admin@example.test", password: PW, otp: code } });
  const b = await s.api("/api/auth/login", { method: "POST", body: { email: "admin@example.test", password: PW, otp: code } });
  assert.equal(a.status, 200); assert.equal(b.status, 401);
});

test("unknown user and wrong password give the same answer", async () => {
  const a = await s.api("/api/auth/login", { method: "POST", body: { email: "nobody@example.test", password: PW } });
  const b = await s.api("/api/auth/login", { method: "POST", body: { email: "staff@example.test", password: "wrong-password-1" } });
  assert.deepEqual(a.json, b.json);
});

test("account locks after repeated failures even from different IPs", async () => {
  await s.addUser("victim@example.test", "staff", { totp: false });
  let last;
  for (let i = 0; i < 6; i++) last = await s.api("/api/auth/login", { method: "POST", body: { email: "victim@example.test", password: "wrong-password-1" } });
  assert.equal(last.status, 429); assert.equal(last.json.error, "account_locked");
  const good = await s.api("/api/auth/login", { method: "POST", body: { email: "victim@example.test", password: PW } });
  assert.equal(good.status, 429);
  assert.ok(s.app.db.prepare("SELECT count(*) AS n FROM audit_log WHERE action='login.fail'").get().n >= 5);
});

test("login endpoint is rate limited per IP", async () => {
  const ip = "198.51.100.7"; const codes = [];
  for (let i = 0; i < 12; i++) codes.push((await s.api("/api/auth/login", { method: "POST", ip, body: { email: "x" + i + "@example.test", password: "whatever-123456" } })).status);
  assert.ok(codes.includes(429));
});

async function sessionFor(email, secret, d = 0) {
  s.app.db.prepare("UPDATE users SET last_totp_step=0 WHERE email=?").run(email); // simulates time passing between logins
  d = Math.min(d, 1);
  const r = await s.api("/api/auth/login", { method: "POST", body: { email, password: PW, ...(secret ? { otp: otpNow(secret, d) } : {}) } });
  assert.equal(r.status, 200, JSON.stringify(r.json));
  return { cookie: r.headers.get("set-cookie").split(";")[0], csrf: r.json.csrf };
}

test("admin API: no session = 401, staff cannot reach admin-only routes", async () => {
  assert.equal((await s.api("/api/admin/orders")).status, 401);
  const st = await sessionFor("staff@example.test", null);
  assert.equal((await s.api("/api/admin/orders", { cookie: st.cookie })).status, 200);
  assert.equal((await s.api("/api/admin/audit", { cookie: st.cookie })).status, 403);
  const put = await s.api("/api/admin/products/p-new-one", { method: "PUT", cookie: st.cookie, headers: { "x-csrf-token": st.csrf }, body: {} });
  assert.equal(put.status, 403);
});

test("mutations need the CSRF token and a same-origin Origin header", async () => {
  const st = await sessionFor("staff@example.test", null);
  const body = { delta: 1, reason: "count" };
  assert.equal((await s.api("/api/admin/products/p-two/stock", { method: "POST", cookie: st.cookie, body })).json.error, "bad_csrf");
  assert.equal((await s.api("/api/admin/products/p-two/stock", { method: "POST", cookie: st.cookie, headers: { "x-csrf-token": "wrong" }, body })).status, 403);
  assert.equal((await s.api("/api/admin/products/p-two/stock", { method: "POST", cookie: st.cookie, headers: { "x-csrf-token": st.csrf, origin: "https://evil.example" }, body })).json.error, "bad_origin");
  const ok = await s.api("/api/admin/products/p-two/stock", { method: "POST", cookie: st.cookie, headers: { "x-csrf-token": st.csrf }, body });
  assert.equal(ok.status, 200);
});

test("stock cannot be adjusted below zero; movements are logged", async () => {
  const st = await sessionFor("staff@example.test", null);
  const h = { "x-csrf-token": st.csrf };
  const r = await s.api("/api/admin/products/p-two/stock", { method: "POST", cookie: st.cookie, headers: h, body: { delta: -9999, reason: "x" } });
  assert.equal(r.status, 409);
  assert.ok(s.app.db.prepare("SELECT count(*) AS n FROM stock_movements WHERE user_id IS NOT NULL").get().n >= 1);
});

test("order status flow, restock on cancel, invalid transitions blocked", async () => {
  const st = await sessionFor("staff@example.test", null);
  const h = { "x-csrf-token": st.csrf };
  const o = await s.api("/api/orders", { method: "POST", body: { items: [{ id: "p-two", qty: 1 }], customer_name: "Flow Test", phone: "01112345678", governorate: "Giza", address: "5 Flow Road", payment_method: "cod" } });
  const n = o.json.order.number;
  const stock0 = s.app.db.prepare("SELECT stock FROM products WHERE id='p-two'").get().stock;
  const set = (status) => s.api(`/api/admin/orders/${n}/status`, { method: "POST", cookie: st.cookie, headers: h, body: { status } });
  assert.equal((await set("delivered")).status, 409);
  assert.equal((await set("confirmed")).status, 200);
  assert.equal((await set("cancelled")).status, 200);
  assert.equal(s.app.db.prepare("SELECT stock FROM products WHERE id='p-two'").get().stock, stock0 + 1);
  assert.equal((await set("shipped")).status, 409);
});

test("logout invalidates the session", async () => {
  const st = await sessionFor("staff@example.test", null);
  assert.equal((await s.api("/api/auth/logout", { method: "POST", cookie: st.cookie, headers: { "x-csrf-token": st.csrf } })).status, 200);
  assert.equal((await s.api("/api/admin/orders", { cookie: st.cookie })).status, 401);
});

test("catalogue import is all-or-nothing and reports the row number", async () => {
  const ad = await sessionFor("admin@example.test", adminSecret, 2);
  const h = { "x-csrf-token": ad.csrf };
  const good = { id: "imp-good", name: "مستورد", category: "home", price: 99, stock: 3 };
  const bad = { id: "imp-bad", name: "x", category: "home", price: -5, stock: 3 };
  const r = await s.api("/api/admin/import", { method: "POST", cookie: ad.cookie, headers: h, body: { products: [good, bad] } });
  assert.equal(r.status, 400); assert.equal(r.json.row, 2);
  assert.equal(s.app.db.prepare("SELECT count(*) AS n FROM products WHERE id='imp-good'").get().n, 0);
  const ok = await s.api("/api/admin/import", { method: "POST", cookie: ad.cookie, headers: h, body: { products: [good] } });
  assert.equal(ok.json.imported, 1);
  const xss = await s.api("/api/admin/import", { method: "POST", cookie: ad.cookie, headers: h, body: { products: [{ ...good, id: "imp-xss", images: ["javascript:alert(1)"] }] } });
  assert.equal(xss.json.error, "invalid_images");
});
