// ─── ListGroup, ListRow — grouped rows on one card ───────────────────────────
//
//   <ListGroup title="Account">
//     <ListRow icon={<UserIcon />} label="Personal details" onClick={…} />
//     <ListRow label="Email" value={user.email} />
//   </ListGroup>
//
// The settings pattern: rows share one card with inset dividers. A row has an
// optional line icon, a label, an optional description, an optional value on
// the right, and a chevron when it opens something. For lists people read or
// pick from; data with columns to compare is a table.

import type { ReactNode } from "react";

export function ListGroup({ title, children }: { title?: ReactNode; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      {title && <h2 className="px-1 text-base font-bold text-ink">{title}</h2>}
      <div className="ui-card px-4">
        <ul className="divide-y divide-line">{children}</ul>
      </div>
    </section>
  );
}

interface ListRowProps {
  label: ReactNode;
  /** A 20–24px line icon, drawn in ink. */
  icon?: ReactNode;
  description?: ReactNode;
  /** Right-aligned text or element (a value, a badge). */
  value?: ReactNode;
  /** Makes the whole row a button with a chevron. */
  onClick?: () => void;
}

export function ListRow({ label, icon, description, value, onClick }: ListRowProps) {
  const body = (
    <>
      {icon && <span className="shrink-0 text-ink">{icon}</span>}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-base text-ink">{label}</span>
        {description && <span className="block truncate text-sm text-ink-soft">{description}</span>}
      </span>
      {value !== undefined && <span className="shrink-0 text-right text-sm text-ink-soft">{value}</span>}
      {onClick && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-ink">
          <path d="M9 6l6 6-6 6" />
        </svg>
      )}
    </>
  );

  if (!onClick) return <li className="flex items-center gap-3 py-3">{body}</li>;
  return (
    <li>
      <button type="button" onClick={onClick} className="ui-hover flex w-full items-center gap-3 rounded-control py-3 text-left">
        {body}
      </button>
    </li>
  );
}
