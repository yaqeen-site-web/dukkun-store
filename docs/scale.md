# Behaviour at 10,000 products

The current build is honest about being a static site. Here is exactly where it stops being the
right tool, and what to change first.

## What happens today

| Step | 12 products | 1,000 | 10,000 |
| --- | --- | --- | --- |
| `catalog.js` download | ~17 KB | ~1.4 MB | ~14 MB (gzipped ~3 MB) |
| Index build (first search) | <5 ms | ~120 ms | ~1.2 s, blocking |
| Filter + sort | <1 ms | ~5 ms | ~40 ms per interaction |
| Render page of 12 | instant | instant | instant (only the page is rendered) |

At 10,000 rows the site still *works*, but three things break the experience:

1. **The download.** A 14 MB catalog blocks the first paint for anyone on a mobile connection.
2. **The index build.** One long task on the main thread; the page freezes for about a second on the
   first search.
3. **Data churn.** Every price change means a new commit and a new deploy.

## What would change, in order

1. **Split the catalog into shards.** `catalog/index.json` (ids + names only, ~300 KB) plus one file
   per category or per 1,000 products. The listing pages load only the shard they need.
2. **Move search to a server.** A single endpoint `GET /search?q=&cat=&brand=&min=&max=&sort=&page=`
   backed by Postgres full-text (or Meilisearch/Typesense for typo tolerance and Arabic stemming).
   The client keeps the same renderer; only `DK.search()` becomes a fetch. This also removes the
   index build from the main thread.
3. **Paginate on the server.** The UI already paginates; the query string already carries the state,
   so the endpoint can be a drop-in.
4. **Cache.** `Cache-Control: public, max-age=60, stale-while-revalidate=600` on catalog responses,
   plus ETags. Product images go to a CDN with content-hashed names.
5. **Move the cart server-side** once accounts exist, so a cart survives a device change.
6. **Index the catalog for search engines** with a generated `sitemap.xml` and per-product
   server-rendered pages; a JS-only product page is invisible to most crawlers.

None of that is needed for a few hundred products, which is the realistic first year for this store.
The current build is deliberately the version that needs no server, no build and no monthly bill.
