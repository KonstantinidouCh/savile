// ─── StatusBadge — every status in the app ───────────────────────────────────
//
//   <StatusBadge status={request.status} />
//
// What a status looks like is decided in utils/statusAppearance.ts; this file
// only draws it: a tinted pill in the tone's colour, a glyph that repeats the
// meaning (so it reads without colour), the label, and a tooltip.

import { statusAppearance, type StatusGlyph, type StatusTone } from "../utils/statusAppearance";

// Written out in full so Tailwind finds every class.
const TONE_CLASS: Record<StatusTone, string> = {
  progress: "bg-brand/10 text-brand border-brand/30",
  attention: "bg-warning/10 text-warning border-warning/30",
  success: "bg-success/10 text-success border-success/30",
  danger: "bg-danger/10 text-danger border-danger/30",
  neutral: "bg-ink-soft/10 text-ink-soft border-ink-soft/30",
};

export function StatusBadge({ status }: { status: string | null | undefined }) {
  const look = statusAppearance(status);
  // align-middle: an inline-flex box sits on its first child's baseline, and the
  // live dot and the SVG glyphs have different ones, so table rows came out
  // 2px taller or shorter depending on the status.
  return (
    <span
      title={look.tooltip}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-button border px-2.5 py-0.5 align-middle text-xs font-medium ${TONE_CLASS[look.tone]}`}
    >
      <Glyph glyph={look.glyph} />
      {look.label}
    </span>
  );
}

function Glyph({ glyph }: { glyph: StatusGlyph }) {
  if (glyph === "live") {
    return <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 animate-pulse-dot rounded-full bg-current" />;
  }
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      {glyph === "check" && <path d="M2.3 5.3l1.8 1.8 3.6-4" />}
      {glyph === "cross" && <path d="M3 3l4 4M7 3L3 7" />}
      {glyph === "minus" && <path d="M2.6 5h4.8" />}
      {glyph === "clock" && (
        <>
          <circle cx="5" cy="5" r="3.7" />
          <path d="M5 3.1V5l1.2 0.9" />
        </>
      )}
      {glyph === "slash" && (
        <>
          <circle cx="5" cy="5" r="3.7" />
          <path d="M2.4 7.6l5.2-5.2" />
        </>
      )}
    </svg>
  );
}
