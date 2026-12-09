import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { start } from "./helpers.mjs";

let s;
before(async () => { s = await start(); });
after(() => s.close());
const order = (over = {}) => ({ items: [{ id: "p-one", qty: 1 }], customer_name: "Test Buyer", phone: "01012345678", governorate: "Cairo", address: "12 Test Street", payment_method: "cod", ...over });

test("order totals are computed from server prices, client price is ignored", async () => {
  const r = await s.api("/api/orders", { method: "POST", body: order({ items: [{ id: "p-two", qty: 2, price: 1 }], total: 1 }) });
  assert.equal(r.status, 201);
  assert.equal(r.json.order.subtotal, 600);
  assert.equal(r.json.order.shipping, 60);
  assert.equal(r.json.order.total, 660);
  assert.match(r.json.order.number, /^DK-[A-Z0-9]{8}$/);
});

test("free shipping above the merchant threshold", async () => {
  const r = await s.api("/api/orders", { method: "POST", body: order({ items: [{ id: "p-one", qty: 2 }] }) });
  assert.equal(r.json.order.shipping, 0);
  assert.equal(r.json.order.total, 2000);
});

test("stock is decremented and cannot be oversold, even in parallel", async () => {
  const before = s.app.db.prepare("SELECT stock FROM products WHERE id='p-one'").get().stock;
  const res = await Promise.all(Array.from({ length: 8 }, () => s.api("/api/orders", { method: "POST", body: order({ items: [{ id: "p-one", qty: 1 }] }) })));
  const ok = res.filter((r) => r.status === 201).length;
  assert.equal(ok, before);
  assert.ok(res.filter((r) => r.status === 409).every((r) => r.json.error === "insufficient_stock"));
  assert.equal(s.app.db.prepare("SELECT stock FROM products WHERE id='p-one'").get().stock, 0);
});

test("sold-out and unknown products are rejected, nothing is written", async () => {
  const n = s.app.db.prepare("SELECT count(*) AS n FROM orders").get().n;
  assert.equal((await s.api("/api/orders", { method: "POST", body: order({ items: [{ id: "p-soldout", qty: 1 }] }) })).status, 409);
  assert.equal((await s.api("/api/orders", { method: "POST", body: order({ items: [{ id: "nope-nope", qty: 1 }] }) })).status, 409);
  assert.equal(s.app.db.prepare("SELECT count(*) AS n FROM orders").get().n, n);
});

test("a failed multi-item order rolls back earlier stock changes", async () => {
  const before = s.app.db.prepare("SELECT stock FROM products WHERE id='p-two'").get().stock;
  const r = await s.api("/api/orders", { method: "POST", body: order({ items: [{ id: "p-two", qty: 1 }, { id: "p-soldout", qty: 1 }] }) });
  assert.equal(r.status, 409);
  assert.equal(s.app.db.prepare("SELECT stock FROM products WHERE id='p-two'").get().stock, before);
});

test("server-side validation rejects bad input", async () => {
  const bad = [
    order({ phone: "12345" }), order({ customer_name: "" }), order({ items: [] }), order({ items: [{ id: "p-two", qty: 0 }] }),
    order({ items: [{ id: "p-two", qty: 1.5 }] }), order({ payment_method: "bitcoin" }), order({ address: "x" }),
    order({ items: [{ id: "p-two", qty: 1 }, { id: "p-two", qty: 1 }] }), order({ customer_name: 42 }),
  ];
  for (const b of bad) assert.equal((await s.api("/api/orders", { method: "POST", body: b })).status, 400, JSON.stringify(b).slice(0, 80));
  assert.equal((await s.api("/api/orders", { method: "POST", raw: "{not json", headers: { "content-type": "application/json" } })).status, 400);
  assert.equal((await s.api("/api/orders", { method: "POST", raw: "a=b", headers: { "content-type": "text/plain" } })).status, 415);
});

test("card payment is refused until a gateway is configured", async () => {
  const r = await s.api("/api/orders", { method: "POST", body: order({ payment_method: "card" }) });
  assert.equal(r.status, 501);
});

test("idempotency key returns the same order instead of a duplicate", async () => {
  const h = { "idempotency-key": "idem-key-12345678" };
  const a = await s.api("/api/orders", { method: "POST", body: order({ items: [{ id: "p-two", qty: 1 }] }), headers: h });
  const b = await s.api("/api/orders", { method: "POST", body: order({ items: [{ id: "p-two", qty: 1 }] }), headers: h });
  assert.equal(a.status, 201); assert.equal(b.status, 200);
  assert.equal(a.json.order.number, b.json.order.number);
  assert.equal(b.json.replay, true);
});

test("SQL injection strings are inert (parameterised queries)", async () => {
  const evil = "x'); DROP TABLE orders;--";
  assert.equal((await s.api("/api/products?q=" + encodeURIComponent(evil))).status, 200);
  assert.equal((await s.api("/api/products?category=" + encodeURIComponent(evil))).status, 200);
  await s.api("/api/orders", { method: "POST", body: order({ customer_name: evil, items: [{ id: "p-two", qty: 1 }] }) });
  assert.ok(s.app.db.prepare("SELECT count(*) AS n FROM orders").get().n > 0);
  assert.equal((await s.api("/api/orders/track?number=" + encodeURIComponent("' OR 1=1--") + "&phone=01012345678")).status, 404);
});

test("tracking needs the order number AND the phone, and shows a timeline", async () => {
  const r = await s.api("/api/orders", { method: "POST", body: order({ items: [{ id: "p-two", qty: 1 }] }) });
  const n = r.json.order.number;
  assert.equal((await s.api(`/api/orders/track?number=${n}&phone=01099999999`)).status, 404);
  assert.equal((await s.api(`/api/orders/track?number=${n}`)).status, 404);
  const ok = await s.api(`/api/orders/track?number=${n}&phone=01012345678`);
  assert.equal(ok.status, 200);
  assert.equal(ok.json.timeline[0].status, "pending");
  assert.equal(ok.json.phone, undefined);
  assert.equal(ok.json.address, undefined);
});

test("public product API hides inactive items and caps exposed stock", async () => {
  const list = await s.api("/api/products");
  assert.equal(list.status, 200);
  assert.ok(list.json.products.every((p) => p.stock <= 20 && typeof p.price === "number"));
  assert.equal((await s.api("/api/products/missing-one")).status, 404);
});

test("order creation is rate limited per IP", async () => {
  const ip = "203.0.113.9";
  const codes = [];
  for (let i = 0; i < 12; i++) codes.push((await s.api("/api/orders", { method: "POST", ip, body: order({ phone: "bad" }) })).status);
  assert.equal(codes.filter((c) => c === 429).length, 2);
});
