#!/usr/bin/env node
// ─── savile contrast — WCAG contrast of the palette's key pairs ──────
//
//   node contrast.mjs src/shared/theme/theme.css [--json]
//
// Reads hex colour roles from a Tailwind v4 theme (`--color-brand: #…;`) or a
// TypeScript palette (`brand: "#…"`, camelCase keys), and checks the pairs that
// decide whether the UI is readable. Exits 1 if a required pair fails.
// Plain Node 18+, no dependencies.

import { readFileSync } from "node:fs";

const file = process.argv.slice(2).find((a) => !a.startsWith("--"));
if (!file) {
  console.error("usage: node contrast.mjs <theme.css | palette.ts> [--json]");
  process.exit(2);
}

const text = readFileSync(file, "utf8");
const kebab = (k) => k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const colors = {};
for (const m of text.matchAll(/--color-([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,8})\b/g)) colors[m[1]] = m[2];
for (const m of text.matchAll(/^\s*["']?([a-zA-Z][\w]*)["']?\s*:\s*["'](#[0-9a-fA-F]{3,8})["']/gm)) colors[kebab(m[1])] ??= m[2];

function rgb(hex) {
  let h = hex.replace("#", "");
  if (h.length <= 4) h = [...h].map((c) => c + c).join("");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
}
function luminance(hex) {
  const [r, g, b] = rgb(hex).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// [foreground, background, minimum, required?, what it is]
const PAIRS = [
  ["ink", "page", 4.5, true, "body text"],
  ["ink", "surface", 4.5, true, "text on a card"],
  ["ink", "raised", 4.5, true, "text in a control"],
  ["ink-soft", "page", 4.5, true, "secondary text"],
  ["ink-soft", "surface", 4.5, true, "secondary text on a card"],
  ["ink-soft", "raised", 4.5, true, "secondary text in a control"],
  ["on-brand", "brand", 4.5, true, "primary button label"],
  ["brand", "page", 3, true, "focus ring, selected outline (non-text)"],
  ["brand", "page", 4.5, false, "brand as link text — if this fails, the brand is fill-only: draw links in ink"],
  ["brand", "surface", 3, false, "brand outline on a card"],
  ["danger", "page", 4.5, true, "error text"],
  ["danger", "surface", 4.5, true, "error text on a card"],
  ["warning", "page", 4.5, true, "warning text"],
  ["warning", "surface", 4.5, false, "warning badge on a card"],
  ["success", "page", 4.5, true, "success text"],
  ["success", "surface", 4.5, false, "success badge on a card"],
  ["white", "danger", 4.5, true, "danger button label"],
  ["white", "ink", 4.5, true, "toast and active nav text"],
  ["danger-inverse", "ink", 3, false, "error marker on a dark toast"],
  ["success-inverse", "ink", 3, false, "success marker on a dark toast"],
  ["muted", "raised", 3, false, "placeholder text in a control"],
  ["muted", "page", 3, false, "empty-value dash"],
  ["line", "page", 1.3, false, "divider visible on the page"],
  ["line", "raised", 1.3, false, "control border (needs 3:1 if the border is the only sign of the control)"],
  ["surface", "page", 1.05, false, "card visible on the page"],
];

const results = PAIRS.map(([fg, bg, min, required, what]) => {
  if (!colors[fg] || !colors[bg]) return { fg, bg, min, required, what, ratio: null, pass: null };
  const r = ratio(colors[fg], colors[bg]);
  return { fg, bg, min, required, what, ratio: Math.round(r * 100) / 100, pass: r >= min };
});

const failures = results.filter((r) => r.required && r.pass === false);

if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ colors, results, failures: failures.length }, null, 2));
} else {
  console.log(`savile contrast — ${file}\n`);
  for (const r of results) {
    const status = r.pass === null ? "skip" : r.pass ? "pass" : r.required ? "FAIL" : "warn";
    const value = r.ratio === null ? "  —  " : `${r.ratio.toFixed(2)}`.padStart(5);
    console.log(`${status.padEnd(5)} ${value} : 1  (min ${String(r.min).padEnd(4)})  ${`${r.fg} on ${r.bg}`.padEnd(28)} ${r.what}`);
  }
  const missing = results.filter((r) => r.pass === null).flatMap((r) => [r.fg, r.bg].filter((c) => !colors[c]));
  if (missing.length) console.log(`\nRoles not found in the file: ${[...new Set(missing)].join(", ")}`);
  console.log(failures.length ? `\n${failures.length} required pair(s) fail.` : "\nAll required pairs pass.");
}

if (failures.length) process.exitCode = 1;
