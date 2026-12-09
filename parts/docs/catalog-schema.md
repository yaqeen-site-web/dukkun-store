# Catalog schema

One array in `assets/js/catalog.js`:

```js
window.DUKKAN_CATALOG = [ { …product }, { …product } ];
window.DUKKAN_CATEGORIES = [ { id, ar, en, icon } ];
window.DUKKAN_BRANDS = [ { id, ar, en } ];
window.DUKKAN_CATALOG_META = { version, updated, currency, count };
```

No page, component or script contains a product. Everything renders from this array, and
`admin.html` can replace it without touching code.

## Product fields

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `id` | string | yes | Unique, lowercase, url-safe (`ank-q30`). Used as `product.html?id=…` and as the cart key. |
| `sku` | string | no | Seller's code, shown on the product page. Defaults to the id, uppercased. |
| `name` | string | yes | Arabic name. This is what the Arabic site shows. |
| `name_en` | string | no | English name for the toggle. Falls back to `name`. |
| `category` | string | yes | One of the ids in `DUKKAN_CATEGORIES`. Unknown values are rejected by the importer. |
| `brand` | string | yes | One of the ids in `DUKKAN_BRANDS`. |
| `price` | number | yes | Current price in EGP. Must be above zero. |
| `old_price` | number \| null | no | Pre-discount price. Only used when it is above `price`; otherwise dropped (the importer warns). |
| `stock` | number | yes | Units available. `0` means sold out, and the add-to-cart button is disabled. `≤ 5` shows "last N". |
| `rating` | number | no | 0–5, one decimal. Clamped at 5. |
| `reviews` | number | no | Count shown next to the stars. |
| `specs` | array | no | Rows of `[key_ar, value_ar, key_en, value_en]`. Rendered as a definition list, and used as the rows of the compare table. |
| `images` | array | no | Paths, first one is the card image. Defaults to `assets/img/p/<id>-1.svg`. |
| `tags` | array | no | Extra search keywords, Arabic and English. |
| `description` | string | no | Arabic long copy for the product page. |
| `description_en` | string | no | English long copy. |
| `demo` | boolean | no | `true` on the twelve sample rows. Real rows should be `false`. |

### Example

```js
{
  id: "ank-q30",
  sku: "ANK-Q30-BK",
  name: "سماعة أنكر Soundcore Life Q30 لاسلكية بعزل الضوضاء",
  name_en: "Anker Soundcore Life Q30 Wireless Noise-Cancelling Headphones",
  category: "electronics",
  brand: "anker",
  price: 2650,
  old_price: 3200,
  stock: 14,
  rating: 4.7,
  reviews: 213,
  specs: [
    ["نوع الاتصال", "بلوتوث 5.0", "Connectivity", "Bluetooth 5.0"],
    ["عمر البطارية", "حتى 40 ساعة", "Battery life", "Up to 40 hours"]
  ],
  images: ["assets/img/p/ank-q30-1.svg", "assets/img/p/ank-q30-2.svg"],
  tags: ["سماعة", "بلوتوث", "headphones", "anc"],
  description: "…",
  description_en: "…",
  demo: true
}
```

## CSV import

`admin.html` accepts a header row. Column names are matched case-insensitively, and a few Arabic
aliases work (`الاسم` → `name`, `السعر` → `price`, `القسم` → `category`, `الماركة` → `brand`,
`الكمية` → `stock`).

- `tags` and `images`: separate with `;` or `|` inside the cell (quote the cell).
- `specs`: `key:value|key:value`.
- Numbers may contain spaces, commas or a currency suffix; they are stripped before parsing.

Every row is validated before anything is generated:

1. `id` present, unique, and matching `^[a-z0-9][a-z0-9-_]{1,60}$`.
2. `name` at least 3 characters.
3. `category` and `brand` must exist in the catalog's own lists.
4. `price` a number above zero; `stock` zero or more.
5. `old_price` above `price`, otherwise dropped with a warning.

Rows with errors are reported with their spreadsheet line number and are not included in the
generated catalog. The generated `catalog.js` can be downloaded and committed, or applied to the
current browser only (stored under `dukkan:catalog-override`) so the shop can be reviewed with real
products immediately.
