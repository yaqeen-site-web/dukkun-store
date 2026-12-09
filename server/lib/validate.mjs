export class HttpError extends Error {
  constructor(status, code, extra) { super(code); this.status = status; this.code = code; this.extra = extra; }
}
const strip = (s) => String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim();
export function str(v, min, max, field) {
  if (typeof v !== "string") throw new HttpError(400, "invalid_" + field);
  const s = strip(v);
  if (s.length < min || s.length > max) throw new HttpError(400, "invalid_" + field);
  return s;
}
export const toCents = (n) => Math.round(n * 100);
export const fromCents = (c) => c / 100;

const IMG = /^(assets\/[A-Za-z0-9_\-./]+|https:\/\/[^\s"'<>]+)$/;
const ID = /^[a-z0-9][a-z0-9_-]{1,60}$/;

/* one validator for admin edits and CSV/JSON import; `row` is used in error messages */
export function validateProduct(p, row = 0) {
  const bad = (code) => new HttpError(400, code, { row });
  if (!p || typeof p !== "object" || Array.isArray(p)) throw bad("invalid_product");
  if (typeof p.id !== "string" || !ID.test(p.id)) throw bad("invalid_id");
  if (typeof p.name !== "string" || strip(p.name).length < 2 || p.name.length > 200) throw bad("invalid_name");
  if (typeof p.category !== "string" || !/^[a-z0-9-]{1,40}$/.test(p.category)) throw bad("invalid_category");
  if (!Number.isFinite(p.price) || p.price <= 0 || p.price > 10_000_000) throw bad("invalid_price");
  if (p.old_price != null && (!Number.isFinite(p.old_price) || p.old_price <= p.price)) throw bad("invalid_old_price");
  if (!Number.isInteger(p.stock) || p.stock < 0 || p.stock > 1_000_000) throw bad("invalid_stock");
  const images = p.images == null ? [] : p.images;
  if (!Array.isArray(images) || images.length > 10 || !images.every((i) => typeof i === "string" && IMG.test(i))) throw bad("invalid_images");
  const extra = {};
  for (const k of ["description", "description_en"]) if (p[k] != null) { if (typeof p[k] !== "string" || p[k].length > 5000) throw bad("invalid_" + k); extra[k] = strip(p[k]); }
  if (p.tags != null) { if (!Array.isArray(p.tags) || p.tags.length > 30 || !p.tags.every((t) => typeof t === "string" && t.length <= 40)) throw bad("invalid_tags"); extra.tags = p.tags.map(strip); }
  if (p.specs != null) { if (!Array.isArray(p.specs) || p.specs.length > 40) throw bad("invalid_specs"); extra.specs = p.specs.map((r) => (Array.isArray(r) ? r.slice(0, 4).map((x) => strip(String(x)).slice(0, 200)) : [])); }
  for (const k of ["rating", "reviews"]) if (p[k] != null) { if (!Number.isFinite(p[k]) || p[k] < 0 || p[k] > 1e6) throw bad("invalid_" + k); extra[k] = p[k]; }
  extra.images = images;
  return {
    id: p.id, sku: p.sku == null ? null : str(p.sku, 1, 60, "sku"), name: strip(p.name),
    name_en: p.name_en == null ? null : str(p.name_en, 1, 200, "name_en"),
    category: p.category, brand: p.brand == null ? null : String(p.brand).slice(0, 60),
    price_cents: toCents(p.price), old_price_cents: p.old_price == null ? null : toCents(p.old_price),
    stock: p.stock, data: JSON.stringify(extra),
  };
}

export const PHONE = /^01[0125][0-9]{8}$/;
export function validateOrderInput(b) {
  if (!b || typeof b !== "object") throw new HttpError(400, "invalid_body");
  const items = b.items;
  if (!Array.isArray(items) || items.length < 1 || items.length > 30) throw new HttpError(400, "invalid_items");
  const seen = new Set();
  const clean = items.map((it) => {
    if (!it || typeof it.id !== "string" || !ID.test(it.id)) throw new HttpError(400, "invalid_item_id");
    if (!Number.isInteger(it.qty) || it.qty < 1 || it.qty > 20) throw new HttpError(400, "invalid_qty");
    if (seen.has(it.id)) throw new HttpError(400, "duplicate_item");
    seen.add(it.id);
    return { id: it.id, qty: it.qty };
  });
  const phone = typeof b.phone === "string" ? b.phone.replace(/[\s-]/g, "") : "";
  if (!PHONE.test(phone)) throw new HttpError(400, "invalid_phone");
  if (!["cod", "instapay", "card"].includes(b.payment_method)) throw new HttpError(400, "invalid_payment_method");
  return {
    items: clean, phone, payment_method: b.payment_method,
    customer_name: str(b.customer_name, 2, 80, "customer_name"),
    governorate: str(b.governorate, 2, 40, "governorate"),
    address: str(b.address, 5, 300, "address"),
    notes: b.notes == null || b.notes === "" ? null : str(b.notes, 1, 500, "notes"),
  };
}
