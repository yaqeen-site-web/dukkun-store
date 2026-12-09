import crypto from "node:crypto";
import { tx, audit } from "./db.mjs";
import { HttpError, fromCents, toCents } from "./validate.mjs";

const ALPHA = "ABCDEFGHJKMNPQRSTVWXYZ23456789";
const orderNumber = () => "DK-" + Array.from(crypto.randomBytes(8), (b) => ALPHA[b % ALPHA.length]).join("");

export const TRANSITIONS = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["shipped", "cancelled"],
  shipped: ["delivered", "returned"],
  delivered: ["returned"],
  cancelled: [], returned: [],
};
const RESTOCK = new Set(["cancelled", "returned"]);

export function publicOrder(db, o, { timeline = false } = {}) {
  const items = db.prepare("SELECT product_id AS id, name, unit_cents, qty FROM order_items WHERE order_id=?").all(o.id)
    .map((i) => ({ id: i.id, name: i.name, unit_price: fromCents(i.unit_cents), qty: i.qty }));
  const out = {
    number: o.number, status: o.status, payment_method: o.payment_method, payment_status: o.payment_status,
    subtotal: fromCents(o.subtotal_cents), shipping: fromCents(o.shipping_cents), total: fromCents(o.total_cents),
    currency: "EGP", created_at: o.created_at, items,
  };
  if (timeline) out.timeline = db.prepare("SELECT status, note, ts FROM order_events WHERE order_id=? ORDER BY id").all(o.id);
  return out;
}

export function createOrder(ctx, input, idemKey, ip) {
  const { db, config } = ctx;
  if (input.payment_method === "card") throw new HttpError(501, "card_gateway_not_configured");
  return tx(db, () => {
    if (idemKey) {
      const ex = db.prepare("SELECT * FROM orders WHERE idem_key=?").get(idemKey);
      if (ex) return { order: ex, replay: true };
    }
    let subtotal = 0;
    const lines = input.items.map((it) => {
      const p = db.prepare("SELECT id,name,price_cents,stock,active FROM products WHERE id=?").get(it.id);
      if (!p || !p.active) throw new HttpError(409, "product_unavailable", { id: it.id });
      const r = db.prepare("UPDATE products SET stock=stock-?, updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id=? AND stock>=?").run(it.qty, it.id, it.qty);
      if (r.changes !== 1) throw new HttpError(409, "insufficient_stock", { id: it.id, available: p.stock });
      subtotal += p.price_cents * it.qty;
      return { p, qty: it.qty };
    });
    const shipping = subtotal >= toCents(config.shop.freeShippingOver) ? 0 : toCents(config.shop.shippingFlat);
    const number = orderNumber();
    const payStatus = input.payment_method === "cod" ? "cod_pending" : "awaiting_transfer";
    const res = db.prepare(`INSERT INTO orders(number,idem_key,status,payment_method,payment_status,customer_name,phone,governorate,address,notes,subtotal_cents,shipping_cents,total_cents)
      VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(number, idemKey || null, "pending", input.payment_method, payStatus, input.customer_name, input.phone, input.governorate, input.address, input.notes, subtotal, shipping, subtotal + shipping);
    const id = Number(res.lastInsertRowid);
    for (const { p, qty } of lines) {
      db.prepare("INSERT INTO order_items(order_id,product_id,name,unit_cents,qty) VALUES(?,?,?,?,?)").run(id, p.id, p.name, p.price_cents, qty);
      db.prepare("INSERT INTO stock_movements(product_id,delta,reason,order_id) VALUES(?,?,?,?)").run(p.id, -qty, "order", id);
    }
    db.prepare("INSERT INTO order_events(order_id,status,note) VALUES(?,?,?)").run(id, "pending", "order placed");
    audit(db, null, "order.create", number, ip);
    return { order: db.prepare("SELECT * FROM orders WHERE id=?").get(id), replay: false };
  });
}

export function changeStatus(ctx, number, next, user, ip, note = null) {
  const { db } = ctx;
  return tx(db, () => {
    const o = db.prepare("SELECT * FROM orders WHERE number=?").get(number);
    if (!o) throw new HttpError(404, "not_found");
    if (!(TRANSITIONS[o.status] || []).includes(next)) throw new HttpError(409, "invalid_transition", { from: o.status, to: next });
    db.prepare("UPDATE orders SET status=? WHERE id=?").run(next, o.id);
    db.prepare("INSERT INTO order_events(order_id,status,note) VALUES(?,?,?)").run(o.id, next, note);
    if (RESTOCK.has(next)) {
      for (const it of db.prepare("SELECT product_id,qty FROM order_items WHERE order_id=?").all(o.id)) {
        db.prepare("UPDATE products SET stock=stock+? WHERE id=?").run(it.qty, it.product_id);
        db.prepare("INSERT INTO stock_movements(product_id,delta,reason,order_id,user_id) VALUES(?,?,?,?,?)").run(it.product_id, it.qty, next, o.id, user ? user.id : null);
      }
    }
    audit(db, user ? user.id : null, "order.status", `${number} ${o.status}->${next}`, ip);
    return db.prepare("SELECT * FROM orders WHERE id=?").get(o.id);
  });
}
