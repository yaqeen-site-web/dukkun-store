/* Console/CSP audit + functional assertions over the Chrome DevTools Protocol.
   Usage: node tools/audit.mjs <baseUrl> [page ...] */
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

const base = process.argv[2] || "http://localhost:8899";
const pages = process.argv.slice(3).length
  ? process.argv.slice(3)
  : ["index", "product", "search", "cart", "checkout", "order", "track", "admin", "account", "wishlist", "compare", "about", "contact", "faq", "shipping", "404"];

const PORT = 9333;
const chrome = spawn("google-chrome", [
  "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-prefers-reduced-motion",
  "--window-size=1280,900", `--remote-debugging-port=${PORT}`, "--user-data-dir=/tmp/cdp-prof-" + Date.now(),
  "about:blank",
], { stdio: "ignore" });

async function targetWs() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await r.json();
      const page = list.find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch (e) {}
    await sleep(250);
  }
  throw new Error("no devtools target");
}

const wsUrl = await targetWs();
const ws = new WebSocket(wsUrl);
await new Promise((res) => (ws.onopen = res));
let id = 0;
const pending = new Map();
const events = [];
ws.onmessage = (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  } else if (msg.method) events.push(msg);
};
const send = (method, params = {}) =>
  new Promise((res) => {
    const n = ++id;
    pending.set(n, res);
    ws.send(JSON.stringify({ id: n, method, params }));
  });

await send("Page.enable");
await send("Runtime.enable");
await send("Log.enable");

const waitFor = async (method, timeout = 15000) => {
  const t0 = Date.now();
  while (Date.now() - t0 < timeout) {
    const i = events.findIndex((e) => e.method === method);
    if (i >= 0) return events.splice(i, 1)[0];
    await sleep(60);
  }
  return null;
};

const evaluate = async (expr) => {
  const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
  return r.result?.result?.value;
};

let bad = 0;
for (const p of pages) {
  events.length = 0;
  await send("Page.navigate", { url: `${base}/${p}.html` });
  await waitFor("Page.loadEventFired");
  await sleep(1400);
  const violations = events
    .filter((e) => e.method === "Log.entryAdded" && /content security policy|refused to|blocked/i.test(e.params.entry.text))
    .map((e) => e.params.entry.text.slice(0, 160));
  const errors = events
    .filter((e) => e.method === "Runtime.exceptionThrown")
    .map((e) => (e.params.exceptionDetails.exception?.description || e.params.exceptionDetails.text || "").slice(0, 160));
  const netFail = events
    .filter((e) => e.method === "Log.entryAdded" && e.params.entry.level === "error" && /Failed to load|404/.test(e.params.entry.text))
    .map((e) => e.params.entry.text.slice(0, 120));
  const state = await evaluate(`(() => {
    const cs = getComputedStyle(document.body);
    return JSON.stringify({
      theme: document.documentElement.dataset.theme,
      palette: document.documentElement.dataset.palette,
      bg: cs.backgroundColor,
      catalog: (window.DK && DK.getCatalog ? DK.getCatalog().length : -1),
      scripts: [...document.querySelectorAll('script[src]')].length,
      font: document.fonts.check('16px "IBM Plex Sans Arabic"'),
      h1: (document.querySelector('h1')?.textContent || '').trim().slice(0, 40)
    });
  })()`);
  const s = JSON.parse(state || "{}");
  const problems = [...violations, ...errors, ...netFail];
  if (problems.length) bad++;
  console.log(`${problems.length ? "FAIL" : "ok  "} ${p.padEnd(10)} theme=${s.theme} bg=${s.bg} catalog=${s.catalog} font=${s.font} h1="${s.h1}"`);
  problems.slice(0, 4).forEach((x) => console.log(`       ! ${x}`));
}

/* interaction checks on the search page: the go button and the form submit must
   work through the delegated listeners (inline handlers are gone under the CSP) */
events.length = 0;
await send("Page.navigate", { url: `${base}/search.html?q=watch` });
await waitFor("Page.loadEventFired");
await sleep(1200);
const cards = () => evaluate(`document.querySelectorAll('[data-results] > *').length + '|' + (document.querySelector('[data-result-count]')?.textContent || '').trim()`);
const before = await cards();
await evaluate(`(() => { const i = document.getElementById('search-input'); i.value = 'headphones'; i.dispatchEvent(new Event('input', {bubbles:true})); return 1; })()`);
await sleep(700);
const after = await cards();
await evaluate(`(() => { const i = document.getElementById('search-input'); i.value=''; document.querySelector('[data-search-go]').click(); return 1; })()`);
await sleep(700);
const goWorked = await cards();
console.log(`search interaction: q=watch -> ${before} | typed "headphones" -> ${after} | go button -> ${goWorked}`);

ws.close();
chrome.kill();
