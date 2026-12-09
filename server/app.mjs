import http from "node:http";
import { openDb, tx, audit } from "./lib/db.mjs";
import { log } from "./lib/log.mjs";
import { HttpError, validateOrderInput, validateProduct, str, fromCents, PHONE } from "./lib/validate.mjs";
import { createOrder, changeStatus, publicOrder } from "./lib/orders.mjs";
import { verifyPassword, DUMMY_HASH, sha256, randomToken, safeEq, verifyTotp, makeLimiter, signWebhook } from "./lib/security.mjs";

class Reply { constructor(status, body) { this.status = status; this.body = body; } }
const SESSION_MS = 8 * 3600_000;
const LOCK_AFTER = 5, LOCK_MS = 15 * 60_000;

export function createApp(config, db = openDb(config.dbPath)) {
  const limiter = makeLimiter();
  const ctx = { db, config };
  const routes = [];
  const route = (method, path, opts, fn) => routes.push({ method, re: new RegExp("^" + path.replace(/:(\w+)/g, "(?<$1>[^/]+)") + "$"), opts, fn });

  const ipOf = (req) => {
    if (config.trustProxy) { const x = req.headers["x-forwarded-for"]; if (x) return String(x).split(",")[0].trim(); }
    return req.socket.remoteAddress || "unknown";
  };
  const limit = (ip, bucket, max, ms) => {
    const r = limiter(`${bucket}:${ip}`, max, ms);
    if (!r.ok) throw new HttpError(429, "rate_limited", { retry_after: r.retryAfter });
  };

  function baseHeaders(res) {
    res.setHeader("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'; base-uri 'none'");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader("Cross-Origin-Resource-Policy", "same-site");
    res.setHeader("Permissions-Policy", "geolocation=(), camera=(), microphone=()");
    res.setHeader("Cache-Control", "no-store");
    if (config.prod) res.setHeader("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  }
  function cors(req, res, opts) {
    const o = req.headers.origin;
    if (!o || !opts.public) return;
    const allowed = config.allowedOrigins.includes(o) || (!config.prod && config.allowedOrigins.length === 0);
    if (!allowed) return;
    res.setHeader("Access-Control-Allow-Origin", o);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type,Idempotency-Key");
    res.setHeader("Access-Control-Max-Age", "600");
  }
  async function readBody(req, max) {
    const chunks = []; let n = 0;
    for await (const c of req) { n += c.length; if (n <= max) chunks.push(c); } // keep draining so the client gets a clean 413
    if (n > max) throw new HttpError(413, "body_too_large");
    return Buffer.concat(chunks).toString("utf8");
  }
  function cookie(req, name) {
    for (const part of String(req.headers.cookie || "").split(";")) { const i = part.indexOf("="); if (i > 0 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim(); }
    return null;
  }
  const send = (res, status, body, extra = {}) => {
    res.statusCode = status;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    for (const [k, v] of Object.entries(extra)) res.setHeader(k, v);
    res.end(JSON.stringify(body));
  };
  const setSessionCookie = (res, token, maxAge) =>
    res.setHeader("Set-Cookie", `sid=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${maxAge}${config.cookieSecure ? "; Secure" : ""}`);

  /* ---------- public ---------- */
  route("GET", "/api/health", { public: true }, () => { db.prepare("SELECT 1").get(); return { ok: true }; });

  const pubProduct = (r) => {
    const d = JSON.parse(r.data || "{}");
    return { id: r.id, sku: r.sku, name: r.name, name_en: r.name_en, category: r.category, brand: r.brand,
      price: fromCents(r.price_cents), old_price: r.old_price_cents ? fromCents(r.old_price_cents) : null,
      in_stock: r.stock > 0, stock: Math.min(r.stock, 20), ...d };
  };
  route("GET", "/api/products", { public: true }, ({ query }) => {
    const where = ["active=1"], args = [];
    if (query.category) { where.push("category=?"); args.push(String(query.category).slice(0, 40)); }
    if (query.q) { where.push("(name LIKE ? ESCAPE '\\' OR name_en LIKE ? ESCAPE '\\')"); const q = "%" + String(query.q).slice(0, 60).replace(/[\\%_]/g, "\\$&") + "%"; args.push(q, q); }
    const lim = Math.min(Math.max(parseInt(query.limit || "50", 10) || 50, 1), 100);
    const off = Math.max(parseInt(query.offset || "0", 10) || 0, 0);
    const rows = db.prepare(`SELECT * FROM products WHERE ${where.join(" AND ")} ORDER BY name LIMIT ? OFFSET ?`).all(...args, lim, off);
    return { products: rows.map(pubProduct) };
  });
  route("GET", "/api/products/:id", { public: true }, ({ params }) => {
    const r = db.prepare("SELECT * FROM products WHERE id=? AND active=1").get(params.id);
    if (!r) throw new HttpError(404, "not_found");
    return pubProduct(r);
  });

  route("POST", "/api/orders", { public: true, json: true }, ({ body, req, ip }) => {
    limit(ip, "order", 10, 3600_000);
    const key = req.headers["idempotency-key"];
    if (key !== undefined && !/^[A-Za-z0-9_-]{8,64}$/.test(key)) throw new HttpError(400, "invalid_idempotency_key");
    const input = validateOrderInput(body);
    const { order, replay } = createOrder(ctx, input, key, ip);
    log("info", "order.created", { number: order.number, total: order.total_cents / 100, replay });
    return new Reply(replay ? 200 : 201, { order: publicOrder(db, order), replay });
  });

  route("GET", "/api/orders/track", { public: true }, ({ query, ip }) => {
    limit(ip, "track", 20, 15 * 60_000);
    const number = String(query.number || "").toUpperCase(), phone = String(query.phone || "").replace(/[\s-]/g, "");
    const o = PHONE.test(phone) ? db.prepare("SELECT * FROM orders WHERE number=? AND phone=?").get(number, phone) : null;
    if (!o) throw new HttpError(404, "not_found");
    return publicOrder(db, o, { timeline: true });
  });

  /* ---------- payment webhook (gateway -> server, signed) ---------- */
  route("POST", "/api/webhooks/payment", { raw: true }, ({ rawBody, req, ip }) => {
    limit(ip, "webhook", 120, 60_000);
    if (!config.webhookSecret) throw new HttpError(503, "webhook_not_configured");
    const ts = String(req.headers["x-timestamp"] || ""), sig = String(req.headers["x-signature"] || "");
    const age = Math.abs(Date.now() / 1000 - Number(ts));
    const expected = signWebhook(config.webhookSecret, ts, rawBody);
    if (!/^\d{9,13}$/.test(ts) || !(age <= 300) || !safeEq(expected, sig)) {
      log("alert", "webhook.bad_signature", { ip });
      audit(db, null, "webhook.rejected", "bad signature or stale timestamp", ip);
      throw new HttpError(401, "invalid_signature");
    }
    let ev;
    try { ev = JSON.parse(rawBody); } catch { throw new HttpError(400, "invalid_json"); }
    if (!ev || typeof ev.event_id !== "string" || ev.event_id.length > 100 || !["payment.succeeded", "payment.failed"].includes(ev.type)
      || typeof ev.order_number !== "string" || !Number.isFinite(ev.amount)) throw new HttpError(400, "invalid_event");
    return tx(db, () => {
      if (db.prepare("SELECT 1 FROM webhook_events WHERE event_id=?").get(ev.event_id)) return { duplicate: true };
      const o = db.prepare("SELECT * FROM orders WHERE number=?").get(ev.order_number);
      let outcome = "applied";
      if (!o) outcome = "unknown_order";
      else if (Math.round(ev.amount * 100) !== o.total_cents) { outcome = "amount_mismatch"; log("alert", "webhook.amount_mismatch", { order: o.number }); }
      else if (ev.type === "payment.succeeded") {
        if (o.payment_status === "paid") outcome = "already_paid";
        else {
          db.prepare("UPDATE orders SET payment_status='paid' WHERE id=?").run(o.id);
          db.prepare("INSERT INTO order_events(order_id,status,note) VALUES(?,?,?)").run(o.id, o.status, "payment received");
        }
      } else db.prepare("UPDATE orders SET payment_status='failed' WHERE id=?").run(o.id);
      db.prepare("INSERT INTO webhook_events(event_id,payload_hash,outcome) VALUES(?,?,?)").run(ev.event_id, sha256(rawBody), outcome);
      audit(db, null, "webhook." + outcome, `${ev.event_id} ${ev.order_number}`, ip);
      return { received: true, outcome };
    });
  });

  /* ---------- auth ---------- */
  route("POST", "/api/auth/login", { json: true }, async ({ body, res, ip }) => {
    limit(ip, "login", 10, 15 * 60_000);
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase().slice(0, 200) : "";
    const password = typeof body?.password === "string" ? body.password.slice(0, 200) : "";
    const user = db.prepare("SELECT * FROM users WHERE email=?").get(email);
    if (!user) { await verifyPassword(password, DUMMY_HASH); throw new HttpError(401, "invalid_credentials"); }
    if (user.locked_until > Date.now()) throw new HttpError(429, "account_locked", { retry_after: Math.ceil((user.locked_until - Date.now()) / 1000) });
    const fail = (why) => {
      const n = user.failed_logins + 1;
      const lock = n >= LOCK_AFTER ? Date.now() + LOCK_MS : 0;
      db.prepare("UPDATE users SET failed_logins=?, locked_until=? WHERE id=?").run(lock ? 0 : n, lock, user.id);
      audit(db, user.id, "login.fail", why, ip);
      if (lock) log("alert", "account.locked", { user: user.id, ip });
      throw new HttpError(401, "invalid_credentials");
    };
    if (!(await verifyPassword(password, user.pw_hash))) fail("password");
    let step = user.last_totp_step;
    if (user.totp_enabled) {
      if (body.otp === undefined) throw new HttpError(401, "otp_required");
      step = verifyTotp(user.totp_secret, body.otp, user.last_totp_step);
      if (step === null) fail("otp");
    } else if (user.role === "admin") throw new HttpError(403, "admin_requires_2fa");
    db.prepare("UPDATE users SET failed_logins=0, locked_until=0, last_totp_step=? WHERE id=?").run(step, user.id);
    const token = randomToken(), csrf = randomToken(16), now = Date.now();
    db.prepare("DELETE FROM sessions WHERE expires_at<?").run(now);
    db.prepare("INSERT INTO sessions(token_hash,user_id,csrf,created_at,expires_at) VALUES(?,?,?,?,?)").run(sha256(token), user.id, csrf, now, now + SESSION_MS);
    setSessionCookie(res, token, SESSION_MS / 1000);
    audit(db, user.id, "login.ok", null, ip);
    return { user: { email: user.email, role: user.role }, csrf };
  });
  route("POST", "/api/auth/logout", { auth: ["admin", "staff", "customer"] }, ({ session, res, user, ip }) => {
    db.prepare("DELETE FROM sessions WHERE token_hash=?").run(session.token_hash);
    setSessionCookie(res, "", 0);
    audit(db, user.id, "logout", null, ip);
    return { ok: true };
  });
  route("GET", "/api/auth/me", { auth: ["admin", "staff", "customer"] }, ({ user, session }) => ({ user: { email: user.email, role: user.role }, csrf: session.csrf }));

  /* ---------- merchant ---------- */
  const STAFF = ["admin", "staff"], ADMIN = ["admin"];
  route("GET", "/api/admin/orders", { auth: STAFF }, ({ query }) => {
    const where = [], args = [];
    if (query.status) { where.push("status=?"); args.push(String(query.status)); }
    const lim = Math.min(Math.max(parseInt(query.limit || "50", 10) || 50, 1), 200);
    const rows = db.prepare(`SELECT * FROM orders ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY id DESC LIMIT ?`).all(...args, lim);
    return { orders: rows.map((o) => ({ ...publicOrder(db, o), customer_name: o.customer_name, phone: o.phone, governorate: o.governorate, address: o.address, notes: o.notes })) };
  });
  route("POST", "/api/admin/orders/:number/status", { auth: STAFF, json: true }, ({ params, body, user, ip }) => {
    const next = str(body?.status, 3, 20, "status");
    const o = changeStatus(ctx, params.number, next, user, ip, body.note ? str(body.note, 1, 200, "note") : null);
    return publicOrder(db, o, { timeline: true });
  });
  route("GET", "/api/admin/products", { auth: STAFF }, () => ({ products: db.prepare("SELECT id,sku,name,category,price_cents,stock,active FROM products ORDER BY name").all()
    .map((r) => ({ id: r.id, sku: r.sku, name: r.name, category: r.category, price: fromCents(r.price_cents), stock: r.stock, active: !!r.active })) }));
  route("POST", "/api/admin/products/:id/stock", { auth: STAFF, json: true }, ({ params, body, user, ip }) => {
    if (!Number.isInteger(body?.delta) || body.delta === 0 || Math.abs(body.delta) > 100000) throw new HttpError(400, "invalid_delta");
    const reason = str(body.reason ?? "adjustment", 1, 80, "reason");
    return tx(db, () => {
      const r = db.prepare("UPDATE products SET stock=stock+? WHERE id=? AND stock+?>=0").run(body.delta, params.id, body.delta);
      if (r.changes !== 1) { if (!db.prepare("SELECT 1 FROM products WHERE id=?").get(params.id)) throw new HttpError(404, "not_found"); throw new HttpError(409, "stock_would_go_negative"); }
      db.prepare("INSERT INTO stock_movements(product_id,delta,reason,user_id) VALUES(?,?,?,?)").run(params.id, body.delta, reason, user.id);
      audit(db, user.id, "stock.adjust", `${params.id} ${body.delta}`, ip);
      return { id: params.id, stock: db.prepare("SELECT stock FROM products WHERE id=?").get(params.id).stock };
    });
  });
  const upsert = db.prepare(`INSERT INTO products(id,sku,name,name_en,category,brand,price_cents,old_price_cents,stock,data)
    VALUES(@id,@sku,@name,@name_en,@category,@brand,@price_cents,@old_price_cents,@stock,@data)
    ON CONFLICT(id) DO UPDATE SET sku=excluded.sku,name=excluded.name,name_en=excluded.name_en,category=excluded.category,brand=excluded.brand,
      price_cents=excluded.price_cents,old_price_cents=excluded.old_price_cents,stock=excluded.stock,data=excluded.data,updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')`);
  route("PUT", "/api/admin/products/:id", { auth: ADMIN, json: true }, ({ params, body, user, ip }) => {
    const p = validateProduct({ ...body, id: params.id });
    upsert.run(p); audit(db, user.id, "product.upsert", p.id, ip);
    return { ok: true, id: p.id };
  });
  route("POST", "/api/admin/import", { auth: ADMIN, json: true, maxBody: 2_000_000 }, ({ body, user, ip }) => {
    if (!Array.isArray(body?.products) || body.products.length < 1 || body.products.length > 5000) throw new HttpError(400, "invalid_products");
    const clean = body.products.map((p, i) => validateProduct(p, i + 1)); // all rows valid or nothing is written
    tx(db, () => { for (const p of clean) upsert.run(p); });
    audit(db, user.id, "catalog.import", String(clean.length), ip);
    return { imported: clean.length };
  });
  route("GET", "/api/admin/reports/summary", { auth: STAFF }, () => ({
    by_status: db.prepare("SELECT status, count(*) AS n, sum(total_cents)/100.0 AS total FROM orders GROUP BY status").all(),
    paid_revenue: db.prepare("SELECT coalesce(sum(total_cents),0)/100.0 AS v FROM orders WHERE payment_status='paid' AND status NOT IN ('cancelled','returned')").get().v,
    low_stock: db.prepare("SELECT id,name,stock FROM products WHERE active=1 AND stock<=3 ORDER BY stock,name LIMIT 50").all(),
  }));
  route("GET", "/api/admin/audit", { auth: ADMIN }, () => ({ events: db.prepare("SELECT ts,user_id,action,detail,ip FROM audit_log ORDER BY id DESC LIMIT 200").all() }));

  /* ---------- dispatcher ---------- */
  const handler = async (req, res) => {
    const t0 = Date.now();
    const ip = ipOf(req);
    baseHeaders(res);
    let status = 500;
    try {
      const url = new URL(req.url, "http://x");
      const query = Object.fromEntries(url.searchParams);
      limit(ip, "global", 600, 60_000);
      const matches = routes.filter((r) => r.re.test(url.pathname));
      if (req.method === "OPTIONS") {
        const m = matches.find((r) => r.opts.public);
        if (m) cors(req, res, m.opts);
        res.statusCode = m ? 204 : 404; res.end(); status = res.statusCode; return;
      }
      const r = matches.find((x) => x.method === req.method);
      if (!r) throw new HttpError(matches.length ? 405 : 404, matches.length ? "method_not_allowed" : "not_found");
      cors(req, res, r.opts);
      const params = r.re.exec(url.pathname).groups || {};
      let user = null, session = null;
      if (r.opts.auth) {
        const tok = cookie(req, "sid");
        if (tok) {
          session = db.prepare("SELECT * FROM sessions WHERE token_hash=? AND expires_at>?").get(sha256(tok), Date.now());
          if (session) user = db.prepare("SELECT * FROM users WHERE id=?").get(session.user_id);
        }
        if (!user) throw new HttpError(401, "unauthenticated");
        if (!r.opts.auth.includes(user.role)) { audit(db, user.id, "access.denied", url.pathname, ip); throw new HttpError(403, "forbidden"); }
        if (req.method !== "GET") {
          const o = req.headers.origin;
          if (o && new URL(o).host !== req.headers.host) throw new HttpError(403, "bad_origin");
          if (!safeEq(req.headers["x-csrf-token"] || "", session.csrf)) throw new HttpError(403, "bad_csrf");
        }
      }
      let body, rawBody;
      if (req.method === "POST" || req.method === "PUT") {
        rawBody = await readBody(req, r.opts.maxBody || 100_000);
        if (r.opts.json) {
          if (!String(req.headers["content-type"] || "").startsWith("application/json")) throw new HttpError(415, "json_required");
          try { body = rawBody ? JSON.parse(rawBody) : {}; } catch { throw new HttpError(400, "invalid_json"); }
        }
      }
      const out = await r.fn({ req, res, params, query, body, rawBody, user, session, ip });
      status = out instanceof Reply ? out.status : 200;
      send(res, status, out instanceof Reply ? out.body : out);
    } catch (e) {
      if (e instanceof HttpError) {
        status = e.status;
        const extra = e.extra && e.extra.retry_after ? { "Retry-After": String(e.extra.retry_after) } : {};
        send(res, e.status, { error: e.code, ...(e.extra || {}) }, extra);
      } else {
        log("error", "unhandled", { err: String(e && e.stack || e).slice(0, 800) });
        status = 500; send(res, 500, { error: "internal_error" });
      }
    }
    log("info", "req", { method: req.method, path: req.url.split("?")[0], status, ms: Date.now() - t0, ip });
  };

  const server = http.createServer(handler);
  server.requestTimeout = 15_000; server.headersTimeout = 10_000;
  return { server, db, ctx, close: () => new Promise((ok) => server.close(() => { try { db.close(); } catch { /* closed */ } ok(); })) };
}
