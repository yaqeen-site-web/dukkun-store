/* English-mode check: every page is opened with the language set to English and
   the visible text is scanned for Arabic characters that were never translated.
   Proper nouns (the store name, product and brand names, SKUs) legitimately stay
   as they are, so the report prints samples for a human to judge rather than
   failing on a count. Usage: server on 8899, then `node tools/i18n-check.mjs`. */
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import { readdir } from "node:fs/promises";

const BASE = process.env.I18N_BASE || "http://localhost:8899";
const PORT = 9561;

const files = (await readdir(".")).filter((f) => f.endsWith(".html")).sort();
const productFiles = (await readdir("p")).filter((f) => f.endsWith(".html")).sort().map((f) => "p/" + f);
const pages = [...files, ...productFiles];

const chrome = spawn(
  "google-chrome",
  ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-prefers-reduced-motion",
    `--remote-debugging-port=${PORT}`, `--user-data-dir=/tmp/i18n-${Date.now()}`, "--window-size=1280,900", "about:blank"],
  { stdio: "ignore" }
);

async function wsUrl() {
  for (let i = 0; i < 80; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch (e) {}
    await sleep(200);
  }
  throw new Error("no debugger target");
}

const ws = new WebSocket(await wsUrl());
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
ws.onmessage = (m) => {
  const x = JSON.parse(m.data);
  if (x.id && pending.has(x.id)) {
    pending.get(x.id)(x);
    pending.delete(x.id);
  }
};
const send = (method, params = {}) =>
  new Promise((r) => {
    const n = ++id;
    pending.set(n, r);
    ws.send(JSON.stringify({ id: n, method, params }));
  });
const ev = async (js) => (await send("Runtime.evaluate", { expression: js, returnByValue: true })).result.result.value;

await send("Page.enable");
await send("Runtime.enable");
await send("Page.navigate", { url: `${BASE}/index.html` });
await sleep(500);
await ev(`localStorage.setItem("dukkan:lang", "en"); localStorage.removeItem("dukkan:cart"); 1`);

const probe = `(() => {
  const arabic = /[\\u0600-\\u06FF]/;
  const skip = (n) =>
    n.closest("[data-keep-ar]") ||

    n.closest(".brand__name, .logo, .price, .sku") ||
    /* the language button shows the other language on purpose */
    n.closest("[data-lang-btn]") ||
    n.closest("script, style, noscript, template");
  const hits = [];
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walk.nextNode())) {
    const t = (node.nodeValue || "").trim();
    if (!t || !arabic.test(t)) continue;
    const parent = node.parentElement;
    if (!parent || skip(parent)) continue;
    const cs = getComputedStyle(parent);
    if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) === 0) continue;
    hits.push(t.replace(/\\s+/g, " ").slice(0, 60));
  }
  return JSON.stringify({ lang: document.documentElement.lang, dir: document.documentElement.dir, count: hits.length, sample: [...new Set(hits)].slice(0, 6) });
})()`;

let total = 0;
const worst = [];
for (const p of pages) {
  await send("Page.navigate", { url: `${BASE}/${p}` });
  await sleep(1400);
  const r = JSON.parse(await ev(probe));
  total += r.count;
  if (r.count) {
    worst.push([p, r.count]);
    console.log(`${String(r.count).padStart(3)} ${p} [lang=${r.lang} dir=${r.dir}]`);
    r.sample.forEach((s) => console.log("    " + s));
  }
}
worst.sort((a, b) => b[1] - a[1]);
console.log(`\n${total} untranslated text node(s) across ${pages.length} pages; worst: ${worst.slice(0, 5).map(([p, c]) => p + " (" + c + ")").join(", ") || "none"}`);
ws.close();
chrome.kill();
