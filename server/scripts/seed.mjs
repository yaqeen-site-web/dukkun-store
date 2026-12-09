/* npm run seed [path/to/catalog.js]   (default: ../assets/js/catalog.js) */
import { loadConfig } from "../lib/config.mjs";
import { openDb, tx } from "../lib/db.mjs";
import { validateProduct } from "../lib/validate.mjs";
import { readStorefrontCatalog } from "../lib/catalog-source.mjs";

const config = loadConfig();
const file = process.argv[2] || new URL("../../assets/js/catalog.js", import.meta.url).pathname;
const db = openDb(config.dbPath);
const rows = readStorefrontCatalog(file).map((p, i) => validateProduct(p, i + 1));
tx(db, () => {
  const st = db.prepare(`INSERT OR REPLACE INTO products(id,sku,name,name_en,category,brand,price_cents,old_price_cents,stock,data)
    VALUES(@id,@sku,@name,@name_en,@category,@brand,@price_cents,@old_price_cents,@stock,@data)`);
  for (const r of rows) st.run(r);
});
console.log(`seeded ${rows.length} products from ${file} into ${config.dbPath}`);
