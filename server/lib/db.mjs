import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

const MIGRATIONS = [
`CREATE TABLE users(
  id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE, pw_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('admin','staff','customer')),
  totp_secret TEXT, totp_enabled INTEGER NOT NULL DEFAULT 0, last_totp_step INTEGER NOT NULL DEFAULT 0,
  failed_logins INTEGER NOT NULL DEFAULT 0, locked_until INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')));
 CREATE TABLE sessions(
  token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  csrf TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL);
 CREATE TABLE products(
  id TEXT PRIMARY KEY, sku TEXT, name TEXT NOT NULL, name_en TEXT, category TEXT NOT NULL, brand TEXT,
  price_cents INTEGER NOT NULL CHECK(price_cents>0), old_price_cents INTEGER,
  stock INTEGER NOT NULL CHECK(stock>=0), active INTEGER NOT NULL DEFAULT 1,
  data TEXT NOT NULL DEFAULT '{}', updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')));
 CREATE INDEX products_cat ON products(category);
 CREATE TABLE orders(
  id INTEGER PRIMARY KEY, number TEXT NOT NULL UNIQUE, idem_key TEXT UNIQUE,
  status TEXT NOT NULL, payment_method TEXT NOT NULL, payment_status TEXT NOT NULL,
  customer_name TEXT NOT NULL, phone TEXT NOT NULL, governorate TEXT NOT NULL, address TEXT NOT NULL, notes TEXT,
  subtotal_cents INTEGER NOT NULL, shipping_cents INTEGER NOT NULL, total_cents INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')));
 CREATE INDEX orders_status ON orders(status);
 CREATE TABLE order_items(
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id), name TEXT NOT NULL,
  unit_cents INTEGER NOT NULL, qty INTEGER NOT NULL CHECK(qty>0));
 CREATE TABLE order_events(
  id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  status TEXT NOT NULL, note TEXT, ts TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')));
 CREATE TABLE stock_movements(
  id INTEGER PRIMARY KEY, product_id TEXT NOT NULL REFERENCES products(id), delta INTEGER NOT NULL,
  reason TEXT NOT NULL, order_id INTEGER, user_id INTEGER,
  ts TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')));
 CREATE TABLE webhook_events(
  event_id TEXT PRIMARY KEY, received_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  payload_hash TEXT NOT NULL, outcome TEXT NOT NULL);
 CREATE TABLE audit_log(
  id INTEGER PRIMARY KEY, ts TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  user_id INTEGER, action TEXT NOT NULL, detail TEXT, ip TEXT);`,
];

export function migrate(db) {
  db.exec("CREATE TABLE IF NOT EXISTS schema_version(v INTEGER NOT NULL)");
  const row = db.prepare("SELECT max(v) AS v FROM schema_version").get();
  let cur = row && row.v ? row.v : 0;
  for (; cur < MIGRATIONS.length; cur++) {
    db.exec("BEGIN");
    try { db.exec(MIGRATIONS[cur]); db.prepare("INSERT INTO schema_version(v) VALUES(?)").run(cur + 1); db.exec("COMMIT"); }
    catch (e) { db.exec("ROLLBACK"); throw e; }
  }
}

export function openDb(file) {
  if (file !== ":memory:") fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec("PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;");
  migrate(db);
  return db;
}

export function tx(db, fn) {
  db.exec("BEGIN IMMEDIATE");
  try { const r = fn(); db.exec("COMMIT"); return r; }
  catch (e) { try { db.exec("ROLLBACK"); } catch { /* already closed */ } throw e; }
}

export function audit(db, userId, action, detail, ip) {
  db.prepare("INSERT INTO audit_log(user_id,action,detail,ip) VALUES(?,?,?,?)")
    .run(userId ?? null, action, detail == null ? null : String(detail).slice(0, 500), ip ?? null);
}
