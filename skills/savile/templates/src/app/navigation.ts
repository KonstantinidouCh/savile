// ─── Navigation — every top-level destination, defined once ─────────────────
//
// The sidebar renders this list, and routes.tsx maps the same paths to screens,
// so a destination cannot exist in one place and be missing from the other.

export interface NavItem {
  path: string;
  label: string;
  /** An SVG path drawn as a 24px line icon. */
  icon: string;
}

export const NAV_ITEMS: NavItem[] = [
  { path: "/style-guide", label: "Style guide", icon: "M4 5h16M4 12h16M4 19h10" },
  // { path: "/projects", label: "Projects", icon: "M3 7h18v12H3zM8 7V5h8v2" },
];

export const DEFAULT_PATH = NAV_ITEMS[0].path;
