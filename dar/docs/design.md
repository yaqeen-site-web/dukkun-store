# Design notes

## The three palettes

Built as CSS custom properties on `[data-palette]`, so the whole site re-skins from one attribute.

### 1. زعفران وحبر — Saffron & Ink (shipped)

| Role | Colour |
| --- | --- |
| Ink (structure, hero, footer) | `#0a111d` → `#1f2d43` |
| Saffron (primary action, price, accent) | `#e0972c`, deep `#c07d1b` |
| Porcelain (page ground) | `#f8f5ef` |
| Teal (secondary accent, success-adjacent) | `#17695e` |

**Why this one.** Commerce needs two things at once: the calm of a trustworthy surface, and one
loud colour that always means "act here". Ink gives the calm, saffron gives the action, porcelain
keeps product artwork from fighting the page. Saffron is warm and locally legible without falling
into the usual "gold = luxury" cliché, and it survives dark mode: the same hue at `#eaa949` on
`#111a27` clears 4.5:1 for body text, and the ink ground means the dark theme is a real design, not
an inverted light theme.

### 2. طين وزيتون — Clay & Olive

Terracotta `#b85c38`, olive `#55634a`, sand `#f6efe4`. Earthy and slower. It reads handmade, which
suits a market or a food store, and it fights a tech catalog: chargers and power banks look dusty in
terracotta. Kept as an alternate because it is the strongest of the three for a "made by people"
story.

### 3. جرافيت وليمون — Graphite & Citrus

Graphite `#0c0e10`, citrus `#c8f169`, off-white `#f4f5f2`. Technical and loud. Great for a gadget
brand that wants to feel like a hardware startup; poor for a general store, because citrus at large
areas is exhausting and the palette has nowhere soft to put a price.

**Decision:** Saffron & Ink. It carries the widest catalog (electronics → kitchen → kids) without
looking like it belongs to one of them, and the two-accent system (saffron for action, teal for
confirmation) keeps a busy product grid readable.

## Type

One family, `IBM Plex Sans Arabic`, in four weights. It has a real Arabic cut rather than a Latin
face with Arabic bolted on, so Arabic and Latin sit on the same baseline in mixed strings like
"شاحن يوجرين GaN 65 واط". `IBM Plex Mono` for SKUs, order numbers and code.

Scale is fluid (`clamp`), line height 1.7 for body (Arabic needs more leading than Latin), 1.15 for
display. Headings use `text-wrap: balance`, paragraphs `pretty`.

## Layout

- 12-column container at 1280px, gutters fluid to 2.5rem.
- Logical properties everywhere (`margin-inline`, `inset-inline-start`), so RTL is the default and
  the English toggle flips direction without a second stylesheet.
- Mobile: search moves to its own header row, the desktop nav collapses, and a five-item bottom bar
  (home, categories, search, cart, account) carries the primary actions.

## Motion

Four durations, one easing family. Nothing decorative runs longer than 620ms. Product cards lift
4px and scale the image 6% on hover; sections fade up 18px on first scroll into view via
`IntersectionObserver`; the assistant types three dots while it composes. All of it is disabled
under `prefers-reduced-motion`.

## States

Every list has a skeleton (shimmer, direction-aware), an empty state with one useful action, and an
error state where an action can fail (import validation, order lookup, form fields). Product cards
carry in-stock / low-stock / sold-out states, and the sold-out button is disabled rather than
hidden.

## What the structure drew on

Read for structure and interaction, not copied:

- **[saleor/storefront](https://github.com/saleor/storefront)** (1.6k★, Next.js App Router). Its
  route tree separates checkout and order lookup from the storefront, and carries locale and
  channel in the path: `(storefront)/[locale]/[channel]/(main)/products/[slug]`,
  `(checkout)/order/[key]`, `account/orders/[number]`. I took the page inventory from it: collection
  listing, product page, cart, checkout, order confirmation, order lookup, account → orders →
  order detail, login, static pages.
- **[vercel/commerce](https://github.com/vercel/commerce)** (14.3k★). `app/product/[handle]`,
  `app/search`, `app/search/[collection]`, `app/[page]` — the "one page, many collections" idea is
  why this build has one `search.html` that serves search, category and deals through query params
  instead of four near-identical pages.
- **[Shopify/hydrogen-demo-store](https://github.com/Shopify/hydrogen-demo-store)**. Cart drawer and
  predictive search patterns: suggestions appear as you type, the cart is a panel not a page, and
  every price is formatted from one money helper.
- **Medusa starters** ([medusajs.com/starters](https://medusajs.com/starters)). The B2C starter's
  split between a thin data layer and presentational components is the reason `core.js` (state and
  catalog) is separate from `pages.js` (rendering).

None of these are dependencies. This is a static build with no framework, because the deliverable
has to run on GitHub Pages with no server and no build step for catalog changes.
