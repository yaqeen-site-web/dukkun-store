import fs from "node:fs";
import { loadConfig } from "../lib/config.mjs";
import { openDb, tx } from "../lib/db.mjs";
import { validateProduct } from "../lib/validate.mjs";

const config = loadConfig();
const file = process.argv[2] || new URL("../../data/catalog.json", import.meta.url).pathname;
const cat = JSON.parse(fs.readFileSync(file, "utf8"));
const db = openDb(config.dbPath);
const rows = cat.products.map((p, i) => validateProduct(p, i + 1));
tx(db, () => {
  const st = db.prepare(`INSERT OR REPLACE INTO products(id,sku,name,name_en,category,brand,price_cents,old_price_cents,stock,data)
    VALUES(@id,@sku,@name,@name_en,@category,@brand,@price_cents,@old_price_cents,@stock,@data)`);
  for (const r of rows) st.run(r);
});
console.log(`seeded ${rows.length} products into ${config.dbPath}`);
