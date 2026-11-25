// ─── Tokens — the theme, for code that needs a value ─────────────────────────
//
// theme.css defines every value. This file holds no values: each entry points
// at a CSS variable, so a colour written here can never disagree with the same
// colour in a class. Use it only where a class cannot reach: inline styles, SVG
// attributes, chart libraries, canvas.
//
//   <circle fill={color.brand} />
//   style={{ background: alpha("danger", 0.1) }}
//
// Adding a role means adding it to theme.css, here, the style guide and
// DESIGN.md in the same change.

export const COLOR_ROLES = {
  brand: "Primary action, active / selected / current, focus, links, hover text",
  "on-brand": "Text and icons on a brand fill",
  ink: "Primary text, headings, line icons, secondary button outline",
  "ink-soft": "Secondary text and icons, table headers",
  muted: "Placeholders, empty-value dashes, skipped states",
  line: "Borders, dividers, disabled controls",
  page: "The page background",
  surface: "Cards and grouped sections",
  raised: "Controls and boxes that sit on a card",
  danger: "Errors, rejection, destructive actions",
  "danger-inverse": "Danger on a dark or saturated ground",
  warning: "Waiting, warnings",
  "warning-inverse": "Warning on a dark or saturated ground",
  success: "Success, approval, completion",
  "success-inverse": "Success on a dark or saturated ground",
} as const;

export type ColorRole = keyof typeof COLOR_ROLES;

type CamelCase<S extends string> = S extends `${infer H}-${infer T}` ? `${H}${Capitalize<CamelCase<T>>}` : S;

function toCamel(role: string): string {
  return role.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
}

/** `color.brand`, `color.inkSoft` … → `var(--color-…)`. */
export const color = Object.fromEntries(
  (Object.keys(COLOR_ROLES) as ColorRole[]).map((role) => [toCamel(role), `var(--color-${role})`]),
) as { readonly [K in ColorRole as CamelCase<K>]: string };

/** A role at an opacity (0–1), for inline styles: `alpha("brand", 0.1)`. */
export function alpha(role: ColorRole, opacity: number): string {
  const percent = Math.round(Math.min(1, Math.max(0, opacity)) * 100);
  return `color-mix(in srgb, var(--color-${role}) ${percent}%, transparent)`;
}

/** Z-index layers. Classes use the same numbers as `z-[n]`. */
export const Z = {
  stickyHeader: 10,
  inlinePanel: 50,
  shell: 100,
  modal: 500,
  toast: 600,
  portalPanel: 1000,
} as const;
