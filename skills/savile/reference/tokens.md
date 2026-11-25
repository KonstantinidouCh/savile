# Tokens — one file defines every visual value

Every colour, type size, font, radius, shadow and animation is defined in **`src/shared/theme/theme.css`**. Nothing else in the app writes a value. Change that file and the whole app changes with it; nothing else has to be touched. That is what makes "give me a palette and build it" possible.

Starter file: [../templates/src/shared/theme/theme.css](../templates/src/shared/theme/theme.css).

## Three ways in, all reading the same variables

| Where | How | Example |
|---|---|---|
| A class | Tailwind utility generated from the theme | `bg-surface`, `text-ink-soft`, `border-line`, `bg-brand/10`, `rounded-card` |
| Code that needs the value (inline style, SVG, chart, canvas) | `import { color, alpha } from "@/shared/theme/tokens"` (adjust the path) | `color.danger`, `alpha("brand", 0.1)` |
| CSS | the CSS variable | `var(--color-line)` |

`tokens.ts` holds **no values**, only `var(--color-…)` references and the descriptions of each role. A hex value written in two files will drift; a variable cannot.

## Replace Tailwind's defaults, do not extend them

The theme starts with `--color-*: initial;` and `--text-*: initial;`. That deletes Tailwind's palette (`blue-500`, `slate-200`…) and its type scale (`text-3xl`…). The only colours and sizes that exist are the project's. A developer, or an agent, cannot reach for `text-gray-500` because it does not compile into anything.

The block is `@theme static`, not plain `@theme`. Plain `@theme` emits only the CSS variables some class uses, so a role no class has used yet (say `warning-inverse`) has no variable, and `color.warningInverse` in code silently resolves to nothing.

Do not write arbitrary values to get around it: `bg-[#f5f5f5]`, `text-[13px]`, `shadow-[0_2px_8px_rgba(…)]`. The audit script flags them. Arbitrary values are acceptable for layout only (`grid-cols-[240px_1fr]`, `max-w-[72ch]`, `z-[500]`).

## Colour roles

Colours are named by **role**, never by hue. "brand" stays "brand" when the brand turns from green to orange; "green-600" would become a lie.

| Role | Class stem | Used for |
|---|---|---|
| `brand` | `brand` | Primary button fill, active / selected / current, focus ring, links, hover text, spinner, logo |
| `on-brand` | `on-brand` | Text and icons on a brand fill |
| `ink` | `ink` | Primary text, headings, line icons, the secondary button outline |
| `ink-soft` | `ink-soft` | Secondary text and icons, table headers |
| `muted` | `muted` | Placeholders, empty-value dashes, skipped states |
| `line` | `line` | Borders, dividers, disabled controls |
| `surface` | `surface` | Cards and grouped sections |
| `page` | `page` | The page background |
| `raised` | `raised` | Controls and boxes that sit on a card (inputs, chips, nested boxes) |
| `danger` / `danger-inverse` | `danger` | Errors, rejection, destructive actions / the same on a dark or saturated ground |
| `warning` / `warning-inverse` | `warning` | Waiting, warnings |
| `success` / `success-inverse` | `success` | Success, approval, completion |
| `white`, `black` | | Kept for the rare literal use (text on a dark toast) |

**Never add a role for a tint.** A selected-row wash is `bg-brand/10`; a pressed primary button is `hover:bg-brand/90`; a faint status background is `bg-success/10`. A new role is justified only by a new *meaning*, and it is added to the theme, `tokens.ts`, the style guide and `DESIGN.md` in the same change.

**Status colours are defined once more, as meanings.** `src/shared/utils/statusAppearance.ts` maps each domain status to a tone (`progress`, `attention`, `success`, `danger`, `neutral`), a label, a glyph and a tooltip. `StatusBadge` draws it; anything else that needs a status colour (a chart, a summary tile) reads the same function. Never colour a status anywhere else.

## Contrast is checked, not guessed

Run `node "${CLAUDE_SKILL_DIR}/scripts/contrast.mjs" src/shared/theme/theme.css`. It checks the pairs that matter against WCAG 2.2:

- `ink`, `ink-soft`, `danger`, `warning`, `success` on `page`, `surface` and `raised`: **4.5:1** (body text).
- `on-brand` on `brand`: **4.5:1** (button labels).
- `brand` on `page`: **4.5:1** if brand is used for link text; 3:1 is enough if brand only fills and outlines.
- `muted` on `page`: **3:1** recommended (placeholders are not essential text, but must be legible).
- `line` against `page`: at least 1.3:1 so dividers are visible; a control border that is the only sign of the control needs **3:1**.
- `surface` against `page`: visible difference (the script warns under 1.05:1).

Theme colours must be hex (`#rrggbb`) so the script can read them.

## Type scale

Six sizes, set on the theme so no other exists:

| Class | Size / line height | Use |
|---|---|---|
| `text-xs` | 13 / 18 px | Captions, meta, table headers, badges |
| `text-sm` | 15 / 22 px | Body text, controls, table cells (the body default) |
| `text-base` | 17 / 24 px | Emphasised body, card titles |
| `text-lg` | 22 / 30 px | Section headings |
| `text-xl` | 26 / 34 px | Page headings |
| `text-2xl` | 34 / 42 px | Key figures |

These sizes are a step larger than Tailwind's because most brand fonts run small. If the chosen font has a large x-height (Verdana-like), drop each size by 1 px in the theme; never add sizes. Weights: 400 body, 500 for emphasis in controls, 600 for buttons and table headers, 700 for headings. Do not use 100–300 for UI text.

`--font-sans` is the one family; `--font-mono` is for code and IDs. Brand fonts are loaded with `@font-face` in the theme file (`font-display: swap`, one block per weight actually used).

## Radius, shadow, z-index, motion

| Token | Default | Use |
|---|---|---|
| `--radius-control` (`rounded-control`) | 12 px | Inputs, select triggers |
| `--radius-panel` (`rounded-panel`) | 16 px | Dropdown panels, popovers, boxes nested in a card |
| `--radius-card` (`rounded-card`) | 24 px | Cards, modals |
| `--radius-button` (`rounded-button`) | 9999 px | Buttons, chips, badges (pill by default; a square brand sets 6 px) |
| `--shadow-hover` | soft, neutral | A clickable card while hovered |
| `--shadow-overlay` | soft, neutral | Dropdowns, popovers, toasts |
| `--shadow-modal` | deeper, neutral | Modal panel |

The radius values are where a brand's shape language lives: a sharp, corporate brand sets them to 4/6/8 and buttons to 6; a soft consumer brand keeps 12/16/24 and pills.

Shadows are neutral (black at low opacity), never brand-coloured.

**Z-index scale** (written as `z-[n]`, the only arbitrary class that is normal):

| Layer | z |
|---|---|
| Sticky table header | 10 |
| Inline dropdown panel | 50 |
| Sidebar / top bar | 100 |
| Modal (backdrop + panel) | 500 |
| Toasts | 600 |
| Portaled popovers and select panels | 1000 (they can open from inside a modal) |

**Motion** classes are defined once in `src/shared/theme/components.css`: `animate-fade-in`, `animate-fade-in-up`, `animate-scale-in`, `animate-slide-in-right`, `animate-fade-out`, `animate-pulse-dot`, `animate-shake`, `skeleton`. All are 150–250 ms, ease-out, and switched off under `prefers-reduced-motion`.

## Component classes

`src/shared/theme/components.css` turns tokens into the few shared visual primitives that several components build on: `ui-card`, `ui-btn` and its variants, `ui-icon-btn`, `ui-input`, `ui-hover`, `ui-th`, scrollbars, skeleton and animations. **Screens use components, not these classes.** The classes exist so the shared components have one definition to build from, and for the rare element that cannot be a component (a router `<Link>` that must look like a button).

One rule in that file solves a whole class of bugs: **inside a `ui-card`, anything painted `bg-surface` renders as `raised`.** Grey on grey is invisible, so a nested section, an icon circle or a hover that uses the surface colour becomes a raised chip on the card, without every element having to know whether it sits on a card.

## Tailwind v3 projects

Tailwind v4 is the default. In an existing v3 project, keep the same roles and rules with a TypeScript palette as the source:

```ts
// src/shared/theme/palette.ts — the one definition of every colour
export const palette = {
  brand: "#0F6E5B",
  onBrand: "#FFFFFF",
  ink: "#151515",
  // …every role from the table above
} as const;
```

```js
// tailwind.config.js
import { palette } from "./src/shared/theme/palette.ts";
const kebab = (k) => k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    // `theme`, not `extend`: Tailwind's own palette and sizes do not exist.
    colors: {
      transparent: "transparent",
      current: "currentColor",
      ...Object.fromEntries(Object.entries(palette).map(([k, v]) => [kebab(k), v])),
    },
    fontSize: {
      xs: ["13px", { lineHeight: "18px" }],
      sm: ["15px", { lineHeight: "22px" }],
      base: ["17px", { lineHeight: "24px" }],
      lg: ["22px", { lineHeight: "30px" }],
      xl: ["26px", { lineHeight: "34px" }],
      "2xl": ["34px", { lineHeight: "42px" }],
    },
    extend: {
      borderRadius: { control: "12px", panel: "16px", card: "24px", button: "9999px" },
      boxShadow: { hover: "…", overlay: "…", modal: "…" },
    },
  },
};
```

Code imports `palette` and an `alpha(hex, opacity)` helper instead of `tokens.ts`; CSS uses `theme('colors.brand')`. The contrast script reads hex values from any file, so point it at `palette.ts`.
