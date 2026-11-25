// ─── Card — the one grouped surface ──────────────────────────────────────────
//
//   <Card>…</Card>
//   <Card onClick={() => open(item.id)} selected={item.id === selectedId}>…</Card>
//
// Surface on page, card radius, no border, no shadow (see .ui-card). With
// onClick the whole card is a button and lifts on hover; selected marks the
// current one. Never put a card inside a card: a box that must stand out inside
// one is `bg-raised rounded-panel`, usually without a border.

import type { ReactNode } from "react";
import { cx } from "../utils/cx";

interface CardProps {
  children: ReactNode;
  /** Makes the whole card a button. */
  onClick?: () => void;
  /** The current or selected card: raised with a brand outline. */
  selected?: boolean;
  /** `none` for content that brings its own padding (a table, a list). */
  padding?: "md" | "none";
  className?: string;
  title?: string;
}

export function Card({ children, onClick, selected = false, padding = "md", className, title }: CardProps) {
  const classes = cx(
    "ui-card",
    padding === "md" && "p-4",
    selected && "bg-raised ring-2 ring-brand",
    className,
  );

  if (!onClick) {
    return (
      <div className={classes} title={title}>
        {children}
      </div>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-pressed={selected}
      className={cx(
        classes,
        "block w-full text-left transition-[box-shadow,transform] duration-200 hover:-translate-y-px hover:shadow-hover",
      )}
    >
      {children}
    </button>
  );
}
