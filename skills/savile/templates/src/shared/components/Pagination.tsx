// ─── Pagination — the pager under every table and paged list ────────────────
//
//   <Pagination offset={offset} limit={PAGE_SIZE} total={total} onChange={setOffset} />
//
// Offset/limit, presentational only: the parent owns `offset` and refetches (or
// re-slices with useClientPagination) on change. `compact` for a narrow list
// pane: keeps the "1–20 of 45" summary, drops first/last, shortens the page.

import type { ReactNode } from "react";
import { IconButton } from "./Button";

interface PaginationProps {
  /** Zero-based index of the first item on this page. */
  offset: number;
  /** Page size. Pass PAGE_SIZE. */
  limit: number;
  total: number;
  onChange: (offset: number) => void;
  compact?: boolean;
}

export function Pagination({ offset, limit, total, onChange, compact = false }: PaginationProps) {
  const page = Math.floor(offset / limit) + 1;
  const pages = Math.max(1, Math.ceil(total / limit));
  const atFirst = page <= 1;
  const atLast = page >= pages;
  const summary = total === 0 ? "No results" : `${offset + 1}–${Math.min(offset + limit, total)} of ${total}`;

  return (
    <nav aria-label="Pagination" className="flex shrink-0 items-center justify-between gap-3 border-t border-line px-4 py-2">
      <span className="whitespace-nowrap text-xs tabular-nums text-ink-soft">{summary}</span>
      <div className="flex items-center gap-1.5">
        {!compact && (
          <PageButton label="First page" disabled={atFirst} onClick={() => onChange(0)}>
            <Chevron double />
          </PageButton>
        )}
        <PageButton label="Previous page" disabled={atFirst} onClick={() => onChange(Math.max(0, offset - limit))}>
          <Chevron />
        </PageButton>
        <span className="whitespace-nowrap px-1.5 text-xs font-medium tabular-nums text-ink">
          {compact ? `${page} / ${pages}` : `Page ${page} of ${pages}`}
        </span>
        <PageButton label="Next page" disabled={atLast} onClick={() => onChange(offset + limit)}>
          <Chevron flip />
        </PageButton>
        {!compact && (
          <PageButton label="Last page" disabled={atLast} onClick={() => onChange((pages - 1) * limit)}>
            <Chevron double flip />
          </PageButton>
        )}
      </div>
    </nav>
  );
}

function PageButton({ label, disabled, onClick, children }: { label: string; disabled: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <IconButton label={label} size="sm" disabled={disabled} onClick={onClick} className="border-line">
      {children}
    </IconButton>
  );
}

function Chevron({ double = false, flip = false }: { double?: boolean; flip?: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={flip ? "-scale-x-100" : undefined}>
      <path d="M10 4L6 8l4 4" />
      {double && <path d="M14 4l-4 4 4 4" />}
    </svg>
  );
}
