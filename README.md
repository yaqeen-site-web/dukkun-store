# دكان · Dukkan

A complete, data-driven storefront built with plain HTML, CSS and JavaScript. Arabic first (RTL), English toggle, light and dark themes, client-side search and filtering, voice search, and a rules-based shopping assistant that answers from the catalog.

Live: **https://yaqeen-site-web.github.io/dukkun-store/** · Repo: https://github.com/yaqeen-site-web/dukkun-store · Catalog demo: 12 products · No build step needed to change products.

---

## What is in the box

| Page | File | What it does |
| --- | --- | --- |
| Home | `index.html` | Hero, category tiles, deals, best sellers, new arrivals, brand strip, newsletter |
| Category | `category.html?cat=electronics` | Listing with filters, sort, pagination |
| Search | `search.html?q=…` | Ranked client-side search, same filters, voice input |
| Product | `product.html?id=ank-q30` | Gallery with zoom, specs, reviews tab, shipping tab, related products |
| Cart | `cart.html` | Line items, quantities, totals, free-shipping threshold |
| Checkout | `checkout.html` | Buyer details, payment choice, order → WhatsApp |
| Wishlist | `wishlist.html` | Saved products, add all to cart |
| Compare | `compare.html` | Up to 4 products side by side, best price and rating marked |
| Account | `account.html` | Local order history + explicit "stub, needs a backend" notice |
| Track order | `track.html` | Order number + phone → status timeline |
| About | `about.html` | How the store works, why prices are quoted |
| Contact | `contact.html` | WhatsApp / phone / email + message form that opens WhatsApp |
| FAQ | `faq.html` | Accordion, orders / shipping / payment / returns |
| Shipping & returns | `shipping.html` | Delivery table by area, return steps, exclusions |
| Admin import | `admin.html` | Paste or upload CSV/JSON, validate row by row, generate the catalog |
| 404 | `404.html` | Recovery links + popular products |

## Structure

```
index.html … 404.html      built pages (this is what Pages serves)
assets/css/                tokens (3 palettes + dark), base, components, pages
assets/js/config.js        brand, WhatsApp number, money rules, storage keys
assets/js/catalog.js       THE CATALOG — 12 demo products + categories + brands
assets/js/core.js          helpers, i18n, cart/wishlist/compare/orders, search index
assets/js/ui.js            header, drawer, suggestions, theme, reveal, toasts
assets/js/pages.js         home, listing, product renderers
assets/js/pages-shop.js    cart, checkout, wishlist, compare, account, track, contact
assets/js/assistant.js     intent rules + Web Speech API in/out
assets/js/import.js        CSV/JSON parser, validator, catalog generator
assets/img/p/              generated product artwork (SVG)
src/                       page templates + layout + partials (the source)
tools/build.mjs            composes src/ → the HTML at the root
tools/gen-images.mjs       regenerates the demo artwork
docs/                      schema, scale notes, design notes, voice notes
```

The pages at the root are static files. `src/` holds the same pages as templates with a shared
layout, so the header, footer, mega menu and mobile nav exist in one place:

```bash
node tools/build.mjs      # rebuild every page from src/
```

Editing a product does **not** need a build: change `assets/js/catalog.js` (or use `admin.html`)
and reload.

## Change these before going live

1. `assets/js/config.js` → `whatsapp.number` (currently a placeholder number), `contact`, `money`.
2. `assets/js/catalog.js` → replace the 12 demo rows with real products (or import them).
3. `admin.html` → remove it or put it behind a login. It is public right now, and a static site
   has no server to protect it.
4. Brand name and colours live in `config.js` and `assets/css/tokens.css`.

## The catalog

One array, one documented schema, no hard-coded products anywhere:

```js
{ id, sku, name, name_en, category, brand, price, old_price, stock,
  rating, reviews, specs, images, tags, description, description_en, demo }
```

Full field reference: [`docs/catalog-schema.md`](docs/catalog-schema.md).
Every demo row carries `demo: true` so real products are easy to tell apart.

## Search and filtering

All client-side: one in-memory index built from the catalog on first use.

- Arabic normalisation (hamza/alef/yaa/taa-marbuta, diacritics stripped), so "سماعه" finds "سماعة".
- Every query token must match a token prefix; exact name hits and better-rated products rank higher.
- Filters: category, brand, price range, in stock, on sale. Sort: relevance, price, rating,
  discount, newest. Pagination at 12 per page. State lives in the URL, so any view is shareable.

How it behaves at 10,000 products, and what would change: [`docs/scale.md`](docs/scale.md).

## Voice

- **Voice search** (header + search page) uses the Web Speech API (`SpeechRecognition`, `ar-EG`).
  Real, no key, no server. Needs Chrome, Edge or Safari, microphone permission, and a secure
  context (https or localhost).
- **Assistant** (bottom corner) is a rules engine over the catalog: price, stock, alternatives,
  cheapest, shipping, returns, payment, warranty, tracking, contact, category browse. It speaks its
  answers with `speechSynthesis` when a voice is available.
- What is *not* real: free-form reasoning. `config.assistant.apiEndpoint` is the hook for a real
  model. Details: [`docs/voice.md`](docs/voice.md).

## Design

Three palettes were built and compared, one shipped: **زعفران وحبر / Saffron & Ink**.
Reasoning, the alternates, and the open-source storefronts the structure drew on:
[`docs/design.md`](docs/design.md). Switch palettes live with `?palette=clay` or
`?palette=citrus`, or `document.documentElement.dataset.palette = "citrus"` in the console.

## Accessibility

Semantic landmarks, skip link, visible focus rings, `aria-pressed` on toggles, `aria-current` on
navigation, labelled form fields with inline errors, live regions for toasts and the assistant
log, keyboard-operable tabs, drawer and modals, and `prefers-reduced-motion` respected.

## Honest limits

- No backend: orders, wishlist and the account page live in `localStorage`. Two browsers, two
  carts. Real accounts need a server.
- Checkout does not take money. It writes the order and opens WhatsApp; the seller replies with the
  final price.
- Product images are generated SVG artwork, not photographs. Drop real photos in `assets/img/p/`
  and point `images` at them.
- `admin.html` is public until it is protected.
