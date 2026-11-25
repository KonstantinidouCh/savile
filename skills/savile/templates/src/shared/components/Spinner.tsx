// ─── Spinner, LoadingState, Skeleton — loading, shown in place ───────────────
//
// Skeletons for a first load, shaped like the content that is coming. Spinner
// for inline or secondary work (a button, a refresh). LoadingState for a whole
// area that has no meaningful skeleton. Never a spinner in the middle of an
// otherwise blank page.

import { TD_CLASS } from "./tableStyles";
import { cx } from "../utils/cx";

export function Spinner({
  size = "md",
  tone = "brand",
  className,
}: {
  size?: "sm" | "md";
  /** `current` takes the surrounding text colour, e.g. inside a button. */
  tone?: "brand" | "current";
  className?: string;
}) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={cx(
        "inline-block shrink-0 animate-spin rounded-full border-current border-t-transparent",
        size === "sm" ? "h-4 w-4 border-2" : "h-7 w-7 border-[2.5px]",
        tone === "brand" ? "text-brand" : "text-current",
        className,
      )}
    />
  );
}

export function LoadingState({ message = "Loading…" }: { message?: string }) {
  return (
    <div className="flex h-48 flex-col items-center justify-center gap-3">
      <Spinner />
      <span className="text-sm text-ink-soft">{message}</span>
    </div>
  );
}

/** A grey block that shimmers. Size it with classes: `<Skeleton className="h-4 w-32" />`. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cx("skeleton", className)} />;
}

/** Placeholder rows for a table body while its first page loads. */
export function SkeletonRows({ rows = 6, cols = 4 }: { rows?: number; cols?: number }) {
  // Fixed widths, not random ones, so the skeleton does not jump on re-render.
  const widths = ["w-3/4", "w-1/2", "w-2/3", "w-1/3"];
  return (
    <>
      {Array.from({ length: rows }, (_, r) => (
        <tr key={r} aria-hidden="true">
          {Array.from({ length: cols }, (_, c) => (
            <td key={c} className={TD_CLASS}>
              <Skeleton className={cx("h-4", widths[(r + c) % widths.length])} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
