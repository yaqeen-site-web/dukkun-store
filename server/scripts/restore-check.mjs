/* Proves the newest backup is restorable: copies it aside, opens it, runs
   integrity_check and compares row counts with the live database. */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { loadConfig } from "../lib/config.mjs";

const TABLES = ["users", "products", "orders", "order_items", "stock_movements", "audit_log"];
export function restoreCheck(config) {
  const files = fs.existsSync(config.backupDir) ? fs.readdirSync(config.backupDir).filter((f) => /^dukkan-.*\.db$/.test(f)).sort() : [];
  if (!files.length) throw new Error("no backups found");
  const latest = path.join(config.backupDir, files.at(-1));
  const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "restore-")), "restored.db");
  fs.copyFileSync(latest, tmp);
  const r = new DatabaseSync(tmp), live = new DatabaseSync(config.dbPath, { readOnly: true });
  const integrity = r.prepare("PRAGMA integrity_check").get().integrity_check;
  const counts = {};
  for (const t of TABLES) counts[t] = { backup: r.prepare(`SELECT count(*) AS n FROM ${t}`).get().n, live: live.prepare(`SELECT count(*) AS n FROM ${t}`).get().n };
  r.close(); live.close(); fs.rmSync(path.dirname(tmp), { recursive: true });
  return { file: latest, integrity, counts };
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const res = restoreCheck(loadConfig());
  console.log(JSON.stringify(res, null, 2));
  if (res.integrity !== "ok") process.exit(1);
}
