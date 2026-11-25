#!/usr/bin/env node
// ─── savile audit — mechanical checks for the skill's rules ──────────
//
//   node audit.mjs [paths…] [--json] [--summary] [--max-lines N] [--no-fail]
//
// Paths default to `src`. Reports every finding as file:line, grouped by rule.
// Exits 1 when there is at least one error (unless --no-fail), so it can run in
// CI or a pre-commit hook. Plain Node 18+, no dependencies.
//
// Opt a line out with a comment on that line or the line above, giving the reason:
//   // savile-ignore hex-color: brand colour of the partner's logo, required by contract
// Opt a whole file out of one rule: `savile-ignore-file <rule>: <reason>` anywhere in it.
//
// The checks are heuristics over text, not a parser. They find the common
// violations cheaply; the audit command adds the review a script cannot do.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, sep } from "node:path";

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const optionValues = new Set([option("--max-lines", null)].filter(Boolean));
const targets = args.filter((a) => !a.startsWith("--") && !optionValues.has(a));
const MAX_LINES = Number(option("--max-lines", "250"));

const CODE_EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs"]);
const STYLE_EXT = new Set([".css"]);
const SKIP_DIRS = new Set(["node_modules", "dist", "build", ".git", "coverage", ".next", ".vite"]);

const posix = (p) => p.split(sep).join("/");
const inTheme = (f) => /\/shared\/theme\//.test(f);
const isComponentKit = (f) => /\/shared\/components\//.test(f);
const isApiLayer = (f) => /\/api\//.test(f) || /\/services?\//.test(f) || /(Api|Service|\.api|\.service)\.(t|j)sx?$/.test(f);
const isJsx = (f) => /\.(t|j)sx$/.test(f);

const PALETTE_HUES =
  "slate|gray|grey|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const COLOR_UTILS = "bg|text|border|border-[trblxy]|ring|ring-offset|outline|fill|stroke|from|via|to|divide|placeholder|accent|caret|decoration|shadow";

// Each rule: id, severity, message (what is wrong → what to do), applies(file), and
// either `line` (a regex tested per line) or `file` (a function over the whole text).
const RULES = [
  {
    id: "hex-color",
    severity: "error",
    message: "Colour value outside the theme → use a role class (bg-surface, text-ink-soft) or color.* from tokens.ts",
    applies: (f) => !inTheme(f),
    line: /(?<![&\w/|])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/,
  },
  {
    id: "raw-color",
    severity: "warning",
    message: "rgb()/hsl()/oklch() outside the theme → a role, or alpha(role, n) from tokens.ts",
    applies: (f) => !inTheme(f),
    line: /\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(/,
  },
  {
    id: "arbitrary-color",
    severity: "error",
    message: "Arbitrary colour class → a role class; a tint is a role at an opacity (bg-brand/10)",
    applies: (f) => !inTheme(f),
    line: new RegExp(`\\b(?:${COLOR_UTILS})-\\[(?:#|rgba?\\(|hsla?\\(|oklch\\(|color-mix|var\\(--color)`),
  },
  {
    id: "arbitrary-size",
    severity: "error",
    message: "Arbitrary text size → one of the six: text-xs, text-sm, text-base, text-lg, text-xl, text-2xl",
    applies: (f) => !inTheme(f),
    line: /\btext-\[\d+(?:\.\d+)?(?:px|rem|em|pt)\]/,
  },
  {
    id: "default-palette",
    severity: "error",
    message: "Tailwind default palette class → a role class (the theme removes these on purpose)",
    applies: () => true,
    line: new RegExp(`\\b(?:${COLOR_UTILS})-(?:${PALETTE_HUES})-(?:50|[1-9]00|950)\\b`),
  },
  {
    id: "type-scale",
    severity: "error",
    message: "Text size outside the scale → text-2xl is the largest; hierarchy comes from weight and space",
    applies: () => true,
    line: /\btext-(?:[3-9]xl)\b/,
  },
  {
    id: "native-select",
    severity: "error",
    message: "Native <select> → <Select> from shared/components",
    applies: isJsx,
    line: /<select\b/,
  },
  {
    id: "raw-table",
    severity: "warning",
    message: "<table> outside the DataTable shell → TableCard + TableScroll + Th/Td/Tr + Pagination",
    applies: (f) => isJsx(f) && !/DataTable\.(t|j)sx$/.test(f),
    file: (text) => (/from\s+["'][^"']*DataTable["']/.test(text) ? [] : matchLines(text, /<table\b/g)),
  },
  {
    id: "raw-control",
    severity: "warning",
    message: "Hand-styled <button>/<input>/<textarea> in a screen → Button, IconButton, TextInput, TextArea inside a Field",
    applies: (f) => isJsx(f) && !isComponentKit(f),
    file: (text) => matchLines(text, /<(?:button|input|textarea)\b[^>]*?\bclassName=/g),
  },
  {
    id: "unportaled-overlay",
    severity: "error",
    message: "Full-screen fixed overlay without a portal → <Modal> (a fixed element inside a transformed ancestor is not fixed to the window)",
    applies: isJsx,
    file: (text) => (/createPortal/.test(text) ? [] : matchLines(text, /\bfixed\b[^"'`]*\binset-0\b|\binset-0\b[^"'`]*\bfixed\b/g)),
  },
  {
    id: "gradient",
    severity: "warning",
    message: "Gradient → a flat fill; gradients are the most common AI-generated tell",
    applies: (f) => !inTheme(f),
    line: /\bbg-(?:gradient-to|linear|radial|conic)-|\b(?:linear|radial|conic)-gradient\(/,
  },
  {
    id: "uppercase",
    severity: "warning",
    message: "uppercase outside table headers → sentence case",
    applies: (f) => !/tableStyles\.(t|j)s$/.test(f) && !inTheme(f),
    line: /\buppercase\b|text-transform:\s*uppercase/,
  },
  {
    id: "network-in-ui",
    severity: "error",
    message: "Network call outside the API layer → a service in features/<x>/<x>Api.ts called through a TanStack Query hook",
    applies: (f) => CODE_EXT.has(extname(f)) && !isApiLayer(f),
    // A default axios import or a call; a type-only import (AxiosError) is fine.
    line: /(?<![\w.])fetch\(|\bimport\s+axios\b|\baxios\.(?:get|post|put|patch|delete|request|create)\(/,
  },
  {
    id: "default-export",
    severity: "warning",
    message: "Default export in shared code → a named export (grep-able, no rename drift)",
    applies: (f) => /\/shared\//.test(f) && CODE_EXT.has(extname(f)),
    line: /^\s*export\s+default\b/,
  },
  {
    id: "any-type",
    severity: "warning",
    message: "`any` → a real type, or a comment saying why it cannot be typed",
    applies: (f) => /\.tsx?$/.test(f),
    line: /:\s*any\b|\bas\s+any\b|<any\b|\bany\[\]/,
  },
  {
    id: "calc-viewport",
    severity: "warning",
    message: "Screen height by h-[calc(100vh-…)] → <Screen kind=\"fit\"> with TableCard/TableScroll fill",
    applies: () => true,
    line: /(?<![\w-])h-\[calc\(100vh/,
  },
  {
    id: "emoji",
    severity: "warning",
    message: "Emoji in UI code → words, and a line icon if one helps",
    applies: (f) => CODE_EXT.has(extname(f)),
    line: /\p{Extended_Pictographic}/u,
  },
  {
    id: "marketing-copy",
    severity: "warning",
    message: "Marketing word in UI text → say plainly what it is or does",
    applies: isJsx,
    line: /\b(?:seamless(?:ly)?|effortless(?:ly)?|supercharge[sd]?|elevate|next-level|revolutioni[sz]e|game-?changer|delightful|magical|empower)\b/i,
  },
  {
    id: "exclamation",
    severity: "warning",
    message: "Exclamation mark in UI text → a plain statement",
    applies: isJsx,
    line: /["'`>][^"'`<>{}=]*[A-Za-z]!\s*["'`<]/,
  },
  {
    id: "file-size",
    severity: "warning",
    message: `Component over ${MAX_LINES} lines → split into sub-components (aim for about 200)`,
    applies: isJsx,
    file: (text) => {
      const n = text.split("\n").length;
      return n > MAX_LINES ? [{ line: 1, text: `${n} lines` }] : [];
    },
  },
];

function matchLines(text, regex) {
  const found = [];
  for (const m of text.matchAll(regex)) {
    const line = text.slice(0, m.index).split("\n").length;
    found.push({ line, text: m[0].split("\n")[0] });
  }
  return found;
}

function walk(path, out) {
  let st;
  try {
    st = statSync(path);
  } catch {
    console.error(`audit: cannot read ${path}`);
    process.exitCode = 2;
    return;
  }
  if (st.isDirectory()) {
    for (const entry of readdirSync(path)) {
      if (!SKIP_DIRS.has(entry)) walk(join(path, entry), out);
    }
  } else if (CODE_EXT.has(extname(path)) || STYLE_EXT.has(extname(path))) {
    out.push(path);
  }
}

// Comments are blanked out (keeping every newline, so line numbers hold) before
// the rules run: a hex value or a class name quoted in a comment is not a violation.
function stripComments(text, file) {
  const keepNewlines = (m) => m.replace(/[^\n]/g, " ");
  let out = text.replace(/\/\*[\s\S]*?\*\//g, keepNewlines);
  // `//` not preceded by ":" (a URL) or a quote (a string starting with //).
  if (CODE_EXT.has(extname(file))) {
    out = out.replace(/(^|[^:"'`\\])\/\/[^\n]*/gm, (m, lead) => lead + keepNewlines(m.slice(lead.length)));
  }
  return out;
}

function ignored(lines, lineNo, ruleId, fileText) {
  const marker = new RegExp(`savile-ignore\\s+(?:[\\w-]+\\s*,\\s*)*${ruleId}\\b`);
  if (new RegExp(`savile-ignore-file\\s+(?:[\\w-]+\\s*,\\s*)*${ruleId}\\b`).test(fileText)) return true;
  return marker.test(lines[lineNo - 1] ?? "") || marker.test(lines[lineNo - 2] ?? "");
}

function audit(files) {
  const findings = [];
  for (const file of files) {
    const rel = posix(relative(process.cwd(), file)) || posix(file);
    const probe = `/${rel}`;
    const text = readFileSync(file, "utf8");
    const lines = text.split("\n");
    const code = stripComments(text, file);
    const codeLines = code.split("\n");

    for (const rule of RULES) {
      if (!rule.applies(probe)) continue;
      const hits = rule.line
        ? codeLines.flatMap((l, i) => (rule.line.test(l) ? [{ line: i + 1, text: lines[i].trim() }] : []))
        : rule.file(code);
      for (const hit of hits) {
        if (ignored(lines, hit.line, rule.id, text)) continue;
        const shown = (lines[hit.line - 1] ?? hit.text).trim();
        findings.push({ rule: rule.id, severity: rule.severity, file: rel, line: hit.line, text: shown.slice(0, 120) });
      }
    }

    lines.forEach((l, i) => {
      if (/savile-ignore(?:-file)?\s+[\w-]+(?:\s*,\s*[\w-]+)*\s*$/.test(l)) {
        findings.push({ rule: "ignore-without-reason", severity: "warning", file: rel, line: i + 1, text: l.trim().slice(0, 120) });
      }
    });
  }
  return findings;
}

function report(findings, fileCount) {
  const errors = findings.filter((f) => f.severity === "error").length;
  const warnings = findings.length - errors;

  if (flag("--json")) {
    console.log(JSON.stringify({ files: fileCount, errors, warnings, findings }, null, 2));
    return errors;
  }

  console.log(`savile audit — ${fileCount} files, ${errors} error(s), ${warnings} warning(s)\n`);
  const messages = Object.fromEntries(RULES.map((r) => [r.id, r.message]));
  messages["ignore-without-reason"] = "savile-ignore without a reason → add `: <why>` after the rule id";

  const byRule = new Map();
  for (const f of findings) byRule.set(f.rule, [...(byRule.get(f.rule) ?? []), f]);
  const ordered = [...byRule.entries()].sort(
    ([, a], [, b]) => (a[0].severity === b[0].severity ? b.length - a.length : a[0].severity === "error" ? -1 : 1),
  );

  for (const [rule, list] of ordered) {
    console.log(`${list[0].severity.padEnd(7)} ${rule} (${list.length})  ${messages[rule]}`);
    if (!flag("--summary")) {
      for (const f of list) console.log(`  ${f.file}:${f.line}  ${f.text}`);
      console.log("");
    }
  }
  if (!findings.length) console.log("No findings.");
  return errors;
}

const files = [];
for (const t of targets.length ? targets : ["src"]) walk(t, files);
const findings = audit(files);
const errors = report(findings, files.length);
if (errors > 0 && !flag("--no-fail")) process.exitCode = 1;
