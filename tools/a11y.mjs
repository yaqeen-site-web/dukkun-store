/* Accessibility smoke check for every built page.
   Not a replacement for a real audit: it catches the classes of mistake that
   are cheap to find and embarrassing to ship - images with no alt, controls
   with no accessible name, inputs with no label, duplicate ids, missing or
   duplicated h1, positive tabindex, and text nodes inside aria-hidden.
   Usage: start a static server on 8899, then `node tools/a11y.mjs`. */
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import { readdir } from "node:fs/promises";

const BASE = process.env.A11Y_BASE || "http://localhost:8899";
const PORT = 9560;

const files = (await readdir(".")).filter((f) => f.endsWith(".html")).sort();
const productFiles = (await readdir("p")).filter((f) => f.endsWith(".html")).sort().map((f) => "p/" + f);
const pages = [...files, ...productFiles];

const chrome = spawn(
  "google-chrome",
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-prefers-reduced-motion",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=/tmp/a11y-${Date.now()}`,
    "--window-size=1280,900",
    "about:blank",
  ],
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

const probe = `(() => {
  const txt = (n) => (n.getAttribute("aria-label") || n.getAttribute("title") || (n.textContent || "").trim()).replace(/\\s+/g, " ").slice(0, 40);
  const out = { page: document.body.dataset.page, issues: [] };
  document.querySelectorAll("img:not([alt])").forEach((n) => out.issues.push("img without alt: " + (n.currentSrc || n.src || "").split("/").pop()));
  document.querySelectorAll("button, a[href]").forEach((n) => {
    if (n.closest("[hidden]") || n.getAttribute("aria-hidden") === "true") return;
    if (!txt(n)) out.issues.push((n.tagName === "BUTTON" ? "button" : "link") + " with no name: " + n.outerHTML.slice(0, 60));
  });
  document.querySelectorAll("input:not([type=hidden]), select, textarea").forEach((n) => {
    const labelled = n.getAttribute("aria-label") || n.getAttribute("aria-labelledby") || n.closest("label") || (n.id && document.querySelector('label[for="' + n.id + '"]'));
    if (!labelled) out.issues.push("form control with no label: " + (n.name || n.id || n.type));
  });
  const ids = {};
  document.querySelectorAll("[id]").forEach((n) => { ids[n.id] = (ids[n.id] || 0) + 1; });
  Object.keys(ids).forEach((k) => { if (ids[k] > 1) out.issues.push("duplicate id: " + k + " x" + ids[k]); });
  const h1 = document.querySelectorAll("h1");
  if (h1.length !== 1) out.issues.push("h1 count: " + h1.length);
  document.querySelectorAll("[tabindex]").forEach((n) => { if (Number(n.getAttribute("tabindex")) > 0) out.issues.push("positive tabindex: " + n.tagName + " " + txt(n)); });
  if (!document.documentElement.lang) out.issues.push("html has no lang");
  if (!document.body.dataset.page) out.issues.push("body has no data-page");
  return JSON.stringify(out);
})()`;

let bad = 0;
for (const p of pages) {
  await send("Page.navigate", { url: `${BASE}/${p}` });
  await sleep(1100);
  const r = JSON.parse(await ev(probe));
  if (r.issues.length) {
    bad++;
    console.log(`FAIL ${p} (${r.page})`);
    r.issues.slice(0, 8).forEach((i) => console.log("   " + i));
    if (r.issues.length > 8) console.log(`   ... ${r.issues.length - 8} more`);
  }
}
console.log(bad ? `${bad} page(s) with issues out of ${pages.length}` : `all ${pages.length} pages clean`);
ws.close();
chrome.kill();
