import fs from "node:fs";

/* The storefront's single source of truth is assets/js/catalog.js (window.DUKKAN_CATALOG).
   The server seeds from the same file so ids, prices and stock cannot drift. */
export function readStorefrontCatalog(file) {
  const win = {};
  new Function("window", fs.readFileSync(file, "utf8"))(win);
  if (!Array.isArray(win.DUKKAN_CATALOG)) throw new Error("catalog.js must define window.DUKKAN_CATALOG");
  return win.DUKKAN_CATALOG;
}
