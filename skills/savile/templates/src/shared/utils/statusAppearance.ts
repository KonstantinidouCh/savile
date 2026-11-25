// ─── Status appearance — how each status looks, defined once ─────────────────
//
// A status string in; its label, tone, glyph and tooltip out. StatusBadge draws
// it, and anything else that shows a status colour (a chart, a summary tile)
// reads the same function. Never colour a status anywhere else, or two screens
// will disagree about whether "running" looks finished.
//
// Colour follows meaning, and a glyph repeats it so a status never depends on
// telling colours apart:
//   progress   brand    still moving                       pulsing dot
//   attention  warning  waiting on someone, or not doable   dot / minus
//   success    success  finished well                      check
//   danger     danger   rejected or broken                 cross
//   neutral    ink-soft stopped without a verdict, unknown slash / clock
//
// Replace the STATUSES table with your domain's vocabulary.

export type StatusTone = "progress" | "attention" | "success" | "danger" | "neutral";
export type StatusGlyph = "live" | "check" | "cross" | "minus" | "clock" | "slash";

export interface StatusAppearance {
  label: string;
  tone: StatusTone;
  glyph: StatusGlyph;
  tooltip: string;
}

const STATUSES: Record<string, StatusAppearance> = {
  draft: { label: "Draft", tone: "neutral", glyph: "slash", tooltip: "Not submitted yet" },
  running: { label: "In progress", tone: "progress", glyph: "live", tooltip: "In progress and waiting for someone to act" },
  pending: { label: "Pending", tone: "attention", glyph: "live", tooltip: "Waiting for a decision" },
  completed: { label: "Completed", tone: "success", glyph: "check", tooltip: "Finished successfully" },
  approved: { label: "Approved", tone: "success", glyph: "check", tooltip: "Approved" },
  rejected: { label: "Rejected", tone: "danger", glyph: "cross", tooltip: "Rejected" },
  failed: { label: "Failed", tone: "danger", glyph: "cross", tooltip: "Stopped by an error" },
  cancelled: { label: "Cancelled", tone: "neutral", glyph: "slash", tooltip: "Cancelled" },
  expired: { label: "Expired", tone: "neutral", glyph: "clock", tooltip: "Timed out waiting for a response" },
};

function humanise(status: string): string {
  const words = status.replace(/[_-]+/g, " ").trim();
  return words ? words[0].toUpperCase() + words.slice(1) : "Unknown";
}

/** An unknown status is neutral — never shown as a success. */
export function statusAppearance(status: string | null | undefined): StatusAppearance {
  const key = (status ?? "").toLowerCase();
  const label = humanise(key);
  return STATUSES[key] ?? { label, tone: "neutral", glyph: "slash", tooltip: label };
}

/** Every known status as a filter option, worded exactly like its badge. */
export function statusOptions(): { value: string; label: string }[] {
  return Object.entries(STATUSES).map(([value, s]) => ({ value, label: s.label }));
}

/** The colour role of a tone, for code that draws a status itself. */
export const TONE_ROLE = {
  progress: "brand",
  attention: "warning",
  success: "success",
  danger: "danger",
  neutral: "ink-soft",
} as const satisfies Record<StatusTone, string>;
