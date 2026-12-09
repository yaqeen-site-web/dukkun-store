#!/usr/bin/env node
/**
 * Generates the demo product artwork as SVG.
 * One visual language: soft paper gradient, duotone line glyph, product code.
 * Real photos replace these through admin.html or by dropping files in assets/img/p/.
 */
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "assets", "img", "p");

const GLYPHS = {
  headphones: `
    <path d="M52 128v-8a68 68 0 0 1 136 0v8"/>
    <rect x="34" y="118" width="34" height="56" rx="15"/>
    <rect x="172" y="118" width="34" height="56" rx="15"/>
    <path d="M86 128h12M142 128h12"/>`,
  earbuds: `
    <path d="M86 74a26 26 0 0 1 26 26v22a22 22 0 0 1-44 0V96a22 22 0 0 1 18-22Z"/>
    <path d="M108 118v26a14 14 0 0 0 28 0v-16"/>
    <path d="M154 78a26 26 0 0 1 26 26v18a22 22 0 0 1-44 0V96a22 22 0 0 1 18-18Z"/>
    <path d="M176 118v22a14 14 0 0 0 28 0v-14"/>`,
  charger: `
    <rect x="70" y="70" width="100" height="112" rx="22"/>
    <path d="M96 70V50m48 20V50"/>
    <rect x="92" y="118" width="24" height="14" rx="5"/>
    <rect x="126" y="118" width="24" height="14" rx="5"/>
    <path d="M120 152v14"/>`,
  cable: `
    <path d="M64 60v34a26 26 0 0 0 26 26h60a26 26 0 0 1 26 26v34"/>
    <rect x="48" y="42" width="32" height="22" rx="6"/>
    <rect x="160" y="164" width="32" height="22" rx="6"/>
    <path d="M110 100h36"/>`,
  battery: `
    <rect x="58" y="74" width="124" height="92" rx="18"/>
    <path d="M104 96l-14 26h20l-6 24 22-32h-20l8-18Z"/>
    <path d="M74 90v60"/>`,
  watch: `
    <rect x="80" y="66" width="80" height="88" rx="24"/>
    <path d="M100 66V44h40v22M100 154v22h40v-22"/>
    <path d="M120 96v18h14"/>`,
  speaker: `
    <rect x="72" y="52" width="96" height="136" rx="24"/>
    <circle cx="120" cy="98" r="20"/>
    <circle cx="120" cy="152" r="13"/>`,
  lamp: `
    <path d="M96 180h48M120 180v-58"/>
    <path d="M120 122 92 84h56Z"/>
    <path d="M74 62h92"/>`,
  cup: `
    <path d="M74 88h84v56a28 28 0 0 1-28 28h-28a28 28 0 0 1-28-28Z"/>
    <path d="M158 100h10a16 16 0 0 1 0 32h-10"/>
    <path d="M74 184h84"/>`,
  sparkle: `
    <path d="m120 60 12 34 34 12-34 12-12 34-12-34-34-12 34-12Z"/>
    <path d="m172 148 6 16 16 6-16 6-6 16-6-16-16-6 16-6Z"/>`,
  dumbbell: `
    <path d="M64 96v48M88 82v76M152 82v76M176 96v48M88 120h64"/>`,
  star: `
    <path d="m120 58 17 36 39 6-28 28 7 39-35-19-35 19 7-39-28-28 39-6Z"/>`,
};

const PRODUCTS = {
  "ank-q30": { glyph: "headphones", hue: 34, code: "ANK · Q30" },
  "ora-pb20": { glyph: "battery", hue: 20, code: "ORA · 20K" },
  "ugr-gan65": { glyph: "charger", hue: 190, code: "UGR · 65W" },
  "ora-freepods4": { glyph: "earbuds", hue: 280, code: "ORA · FP4" },
  "phi-vac": { glyph: "speaker", hue: 210, code: "PHI · 500W" },
  "bas-lamp": { glyph: "lamp", hue: 44, code: "BAS · LED" },
  "phi-blend": { glyph: "cup", hue: 12, code: "PHI · 700W" },
  "xia-kettle": { glyph: "cup", hue: 200, code: "XIA · 1.7L" },
  "ora-tooth": { glyph: "sparkle", hue: 168, code: "ORA · TB" },
  "phi-dryer": { glyph: "cable", hue: 330, code: "PHI · 2100" },
  "bas-bag": { glyph: "star", hue: 96, code: "BAS · 25L" },
  "ora-kidswatch": { glyph: "watch", hue: 260, code: "ORA · GPS" },
};

function svg(id, n, { glyph, hue, code }) {
  const tints = [
    { a: 0.16, b: 0.05 },
    { a: 0.1, b: 0.02 },
    { a: 0.22, b: 0.08 },
  ][n % 3];
  const glyphArt = GLYPHS[glyph] || GLYPHS.star;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="600" height="600" role="img" aria-label="${id}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="hsl(${hue} 42% 96%)"/>
      <stop offset="1" stop-color="hsl(${hue} 30% 88%)"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.42" r="0.62">
      <stop offset="0" stop-color="hsl(${hue} 70% 62%)" stop-opacity="${tints.a}"/>
      <stop offset="1" stop-color="hsl(${hue} 70% 62%)" stop-opacity="0"/>
    </radialGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="6"/>
    </filter>
  </defs>
  <rect width="240" height="240" fill="url(#bg)"/>
  <circle cx="120" cy="104" r="86" fill="url(#glow)"/>
  <ellipse cx="120" cy="196" rx="66" ry="9" fill="hsl(${hue} 30% 40%)" opacity="${tints.b}" filter="url(#soft)"/>
  <g transform="translate(120 118) scale(0.82) translate(-120 -118)" fill="none" stroke="hsl(${hue} 45% 32%)" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
    ${glyphArt}
  </g>
  <circle cx="40" cy="42" r="3" fill="hsl(${hue} 55% 60%)" opacity="0.5"/>
  <text x="20" y="222" font-family="ui-monospace, monospace" font-size="9" letter-spacing="1.6" fill="hsl(${hue} 30% 38%)" opacity="0.75">${code}</text>
</svg>
`;
}

await mkdir(OUT, { recursive: true });
let count = 0;
for (const [id, cfg] of Object.entries(PRODUCTS)) {
  for (let n = 1; n <= 3; n++) {
    await writeFile(path.join(OUT, `${id}-${n}.svg`), svg(id, n, cfg), "utf8");
    count++;
  }
}

// favicon
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="16" fill="#0a111d"/>
  <path d="M18 24h16a12 12 0 0 1 0 24H18z" fill="#e0972c"/>
  <path d="M18 24h16a12 12 0 0 1 0 24H18" fill="none" stroke="#f2bb6a" stroke-width="2.5"/>
  <circle cx="44" cy="21" r="3" fill="#17695e"/>
</svg>
`;
await mkdir(path.join(ROOT, "assets", "img"), { recursive: true });
await writeFile(path.join(ROOT, "assets", "img", "favicon.svg"), favicon, "utf8");

console.log(`wrote ${count} product images + favicon to assets/img/`);
