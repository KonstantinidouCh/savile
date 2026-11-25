// ─── Table styles — the class strings every table cell uses ──────────────────
//
// Apart from DataTable.tsx so a header built by hand (a sortable one) and the
// skeleton rows can share them without importing components.
//
// The header is the one place in the app with UPPERCASE, letter-spaced labels;
// everywhere else labels are sentence case.

/** Header cell. Sticky, so it stays in view while the rows scroll beneath it. */
export const TH_CLASS =
  "sticky top-0 z-10 ui-th whitespace-nowrap border-b border-line px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-ink-soft";

/** Body cell. */
export const TD_CLASS = "border-b border-line px-4 py-2.5 align-middle text-sm text-ink";

/** Body row. `group` lets a cell reveal a hover chevron. No zebra striping. */
export const TR_CLASS = "group transition-colors hover:bg-raised";

/** A row that opens something: its ink text turns brand on hover. */
export const TR_CLICKABLE_CLASS = `${TR_CLASS} cursor-pointer ui-hover`;

/** The current row of a master–detail list. */
export const TR_SELECTED_CLASS = "bg-raised text-brand";
