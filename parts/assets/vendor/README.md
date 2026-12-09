# Vendored libraries

This folder holds third-party code that ships with the storefront. Everything here is
served from this site, never from a CDN, so the Content-Security-Policy can stay
same-origin and no third party sees a shopper's requests.

| file | bytes | sha256 |
| --- | --- | --- |
| fflate.min.js | 32665 | `c3b34f2e9f5e74d4d7d64e01cac7a0c01954c6c406414d42185c7b53d6875ddf` |
| xlsx.full.min.js | 951904 | `cc015130aa8521e7f088f88898eba949ccdcbfb38df0bd129b44b7273c3a6f41` |

## Notes

- `xlsx.full.min.js` (SheetJS) is loaded lazily by the admin importer only, when a
  spreadsheet is dropped. The file's banner does not state a version number, so it is
  pinned by the hash above: before upgrading, download the new build, compare the hash,
  and re-run the importer check with `samples/catalog-sample.xlsx`.
- `fflate.min.js` is the decompression dependency used by the spreadsheet parser.
- Anything added here must be committed with its hash in this table and, if it ever
  comes from a CDN instead, must carry an `integrity` attribute.
