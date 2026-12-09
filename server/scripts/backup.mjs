/* Consistent online backup (VACUUM INTO), integrity-checked, with retention.
   Run daily from cron/systemd: 0 3 * * *  cd server && npm run backup */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { loadConfig } from "../lib/config.mjs";

export function backup(config) {
  fs.mkdirSync(config.backupDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const out = path.join(config.backupDir, `dukkan-${stamp}.db`);
  const src = new DatabaseSync(config.dbPath);
  src.exec(`VACUUM INTO '${out.replace(/'/g, "''")}'`);
  src.close();
  const chk = new DatabaseSync(out, { readOnly: true });
  const ok = chk.prepare("PRAGMA integrity_check").get().integrity_check;
  chk.close();
  if (ok !== "ok") { fs.rmSync(out); throw new Error("backup failed integrity check: " + ok); }
  const all = fs.readdirSync(config.backupDir).filter((f) => /^dukkan-.*\.db$/.test(f)).sort();
  for (const old of all.slice(0, Math.max(0, all.length - config.backupKeep))) fs.rmSync(path.join(config.backupDir, old));
  return out;
}
if (import.meta.url === `file://${process.argv[1]}`) console.log("backup written:", backup(loadConfig()));
