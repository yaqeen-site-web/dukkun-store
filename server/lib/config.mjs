import fs from "node:fs";
import path from "node:path";

const here = import.meta.dirname;

function shopConfig(env) {
  const p = env.SHOP_CONFIG || path.resolve(here, "../../merchant.config.json");
  let money = {};
  try { money = JSON.parse(fs.readFileSync(p, "utf8")).money || {}; } catch { /* defaults */ }
  return {
    freeShippingOver: Number.isFinite(money.freeShippingOver) ? money.freeShippingOver : 1500,
    shippingFlat: Number.isFinite(money.shippingFlat) ? money.shippingFlat : 60,
  };
}

export function loadConfig(env = process.env) {
  const mode = env.NODE_ENV || "development";
  const prod = mode === "production";
  const c = {
    mode, prod,
    port: Number(env.PORT || 8787),
    host: env.HOST || "127.0.0.1",
    dbPath: env.DB_PATH || (mode === "test" ? ":memory:" : path.resolve(here, "../var/dukkan.db")),
    webhookSecret: env.WEBHOOK_SECRET || "",
    allowedOrigins: (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean),
    trustProxy: env.TRUST_PROXY === "1" || mode === "test",
    cookieSecure: prod,
    shop: shopConfig(env),
    backupDir: env.BACKUP_DIR || path.resolve(here, "../var/backups"),
    backupKeep: Number(env.BACKUP_KEEP || 14),
  };
  if (prod && c.webhookSecret.length < 32) throw new Error("WEBHOOK_SECRET must be set (32+ chars) in production");
  return c;
}
