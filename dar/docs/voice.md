# Voice: what is real, what is not

## Real, with no key and no server

**Voice search** (`assets/js/assistant.js`, `[data-voice-search]`).
Uses `window.SpeechRecognition || window.webkitSpeechRecognition` with `lang = "ar-EG"`. One
utterance, then the recognised text fills the search box and the search runs. Errors are handled:
permission denied, no speech, and unsupported browser each get their own message.

Browser support: Chrome and Edge (recognises on Google's servers, so it needs a connection), Safari
14.1+ (on-device). Firefox does not support it; the mic button says so instead of failing silently.
Requires HTTPS or localhost, and microphone permission.

**Spoken answers.** `speechSynthesis` speaks the assistant's reply when a matching Arabic voice is
installed. If none is installed it stays silent rather than reading Arabic with an English voice.

**The assistant itself** is a rules engine over the catalog. It normalises the question the same way
search does, then matches intents:

| Intent | Trigger words (Arabic / English) | Answer source |
| --- | --- | --- |
| Price | سعر، بكام، كام، price, cost | `catalog.price`, `old_price`, discount % |
| Availability | متوفر، موجود، مخزون، in stock | `catalog.stock` |
| Alternatives | بديل، بدائل، زي، similar | Same category or brand, in stock, cheapest first |
| Cheapest | أرخص، أقل سعر، cheapest | Min price, optionally within a category |
| Shipping | شحن، توصيل، كام يوم | `config.money` + policy text |
| Returns | استرجاع، ترجيع، مرتجع | Policy text |
| Payment | دفع، فيزا، كاش، إنستا | Policy text |
| Warranty | ضمان | Policy text |
| Tracking | تتبع، طلبي | Link to `track.html` |
| Contact | رقم، واتساب، تواصل | `config.whatsapp` |
| Browse | أقسام، بتيعوا إيه | Category list |

Product matching scores query tokens against the product's Arabic name, English name, brand,
category and tags, so "سماعة" and "headphones" both land on the same rows.

## Not real

**Free-form reasoning.** It cannot answer "which of these two is better for the gym" or handle a
question that needs world knowledge. It will say it could not match, and offer a search link.

## Upgrading to a real model

`config.assistant.apiEndpoint` is the hook. Set it to your own endpoint that accepts
`{ messages, catalog }` and returns `{ text }`, then replace the body of `answer()` with a fetch that
falls back to the rules engine on error. Keys stay on the server: do not put a provider key in a
static site, where anyone can read it.
