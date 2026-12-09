/* The merchant dashboard talks to exactly these admin endpoints when a store is
   configured with api.baseUrl. This walks the same sequence so an API change
   cannot silently break the dashboard. */
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { start } from "./helpers.mjs";

let s, admin;
before(async () => {
  s = await start();
  const secret = await s.addUser("owner@example.test", "admin");
  const r = await s.login("owner@example.test", secret);
  assert.equal(r.r.status, 200);
  admin = { cookie: r.cookie, csrf: r.csrf };
});
after(() => s.close());

const asAdmin = (path, opts = {}) =>
  s.api(path, { ...opts, cookie: admin.cookie, headers: { "x-csrf-token": admin.csrf, ...(opts.headers || {}) } });

test("dashboard: sign-in returns the user and a CSRF token", async () => {
  const me = await asAdmin("/api/auth/me");
  assert.equal(me.status, 200);
  assert.equal(me.json.user.role, "admin");
  assert.ok(me.json.csrf);
});

test("dashboard: orders list, then a status change the dashboard buttons make", async () => {
  const created = await s.api("/api/orders", {
    method: "POST",
    body: { items: [{ id: "p-one", qty: 1 }], customer_name: "عميل تجربة", phone: "01012345678", governorate: "القاهرة", address: "شارع الاختبار 12", payment_method: "cod" },
    headers: { "idempotency-key": "dash-test-1" },
  });
  assert.equal(created.status, 201);
  const number = created.json.order.number;

  const list = await asAdmin("/api/admin/orders");
  assert.equal(list.status, 200);
  const row = list.json.orders.find((o) => o.number === number);
  assert.ok(row, "the new order appears in the dashboard list");
  assert.equal(row.customer_name, "عميل تجربة");
  assert.equal(row.status, "pending");

  const moved = await asAdmin(`/api/admin/orders/${number}/status`, { method: "POST", body: { status: "confirmed" } });
  assert.equal(moved.status, 200);
  assert.equal(moved.json.status, "confirmed");

  /* an unknown status is refused: 400 for the value, 409 when the state machine says no */
  const bad = await asAdmin(`/api/admin/orders/${number}/status`, { method: "POST", body: { status: "teleported" } });
  assert.ok([400, 409].includes(bad.status), `unknown status refused (got ${bad.status})`);

  const noCsrf = await s.api(`/api/admin/orders/${number}/status`, { method: "POST", body: { status: "shipped" }, cookie: admin.cookie });
  assert.equal(noCsrf.status, 403, "a state change without the CSRF token is refused");
});

test("dashboard: stock tab reads products and posts an adjustment", async () => {
  const before = await asAdmin("/api/admin/products");
  assert.equal(before.status, 200);
  const p = before.json.products.find((x) => x.id === "p-two");
  assert.equal(p.stock, 50);

  const up = await asAdmin("/api/admin/products/p-two/stock", { method: "POST", body: { delta: 5, reason: "received" } });
  assert.equal(up.status, 200);
  assert.equal(up.json.stock, 55);

  const down = await asAdmin("/api/admin/products/p-two/stock", { method: "POST", body: { delta: -500 } });
  assert.equal(down.status, 409, "stock cannot go below zero");

  const zero = await asAdmin("/api/admin/products/p-two/stock", { method: "POST", body: { delta: 0 } });
  assert.equal(zero.status, 400);
});

test("dashboard: catalogue price edit and reports summary", async () => {
  const put = await asAdmin("/api/admin/products/p-two", {
    method: "PUT",
    body: { sku: "TWO", name: "منتج ثان", name_en: "Two", category: "home", brand: null, price: 350, stock: 55, images: ["assets/img/a.svg"] },
  });
  assert.equal(put.status, 200);

  const after = await asAdmin("/api/admin/products");
  assert.equal(after.json.products.find((x) => x.id === "p-two").price, 350);

  const rep = await asAdmin("/api/admin/reports/summary");
  assert.equal(rep.status, 200);
  assert.ok(Array.isArray(rep.json.by_status));
  assert.ok(rep.json.by_status.some((r) => r.status === "confirmed"));
  assert.ok(Array.isArray(rep.json.low_stock));
  assert.equal(typeof rep.json.paid_revenue, "number");
});

test("dashboard: every admin endpoint refuses an anonymous caller", async () => {
  for (const path of ["/api/admin/orders", "/api/admin/products", "/api/admin/reports/summary"]) {
    const r = await s.api(path);
    assert.equal(r.status, 401, path);
  }
});
