// ─── DataTable — the shell every table is built from ────────────────────────
//
//   <TableCard fill>
//     {optional toolbar: Tabs, filters}
//     <TableScroll fill>
//       <table className="w-full border-collapse">
//         <thead><tr><Th>Name</Th>…</tr></thead>
//         <tbody><Tr onClick={…}><Td>…</Td></Tr></tbody>
//       </table>
//     </TableScroll>
//     <Pagination offset={offset} limit={PAGE_SIZE} total={total} onChange={setOffset} />
//   </TableCard>
//
// The rows scroll inside TableScroll, never the page: the header sticks to its
// top and the pager stays under it. Two ways to size it:
//   - `fill` on both, on a fit screen (<Screen kind="fit">): the card takes the
//     height left under whatever sits above it. Nothing is measured, so a filter
//     bar that wraps cannot cause a second scrollbar.
//   - otherwise a cap: the viewport minus `reserve` px, or a fixed `maxHeight`.
// Every table has a Pagination at PAGE_SIZE. A table without one is a bug.

import type { ReactNode } from "react";
import { TD_CLASS, TH_CLASS, TR_CLASS, TR_CLICKABLE_CLASS, TR_SELECTED_CLASS } from "./tableStyles";
import { cx } from "../utils/cx";

export function TableCard({ children, fill = false, className }: { children: ReactNode; fill?: boolean; className?: string }) {
  // Below 260px the rows are unusable; the page scrolls instead of squeezing them.
  return (
    <div className={cx("ui-card flex flex-col overflow-hidden", fill ? "min-h-[260px] flex-1" : "min-h-0", className)}>
      {children}
    </div>
  );
}

export function TableScroll({
  children,
  fill = false,
  reserve = 300,
  maxHeight,
}: {
  children: ReactNode;
  /** Take the rest of a `fill` TableCard. */
  fill?: boolean;
  /** Px of page above and around the table; the rows get the rest of the viewport. */
  reserve?: number;
  /** A fixed cap in px, for a small panel. */
  maxHeight?: number;
}) {
  if (fill) return <div className="min-h-0 flex-1 overflow-auto">{children}</div>;
  // A cap, not a size: a short list stays short.
  return (
    <div className="overflow-auto" style={{ maxHeight: maxHeight ?? `max(240px, calc(100vh - ${reserve}px))` }}>
      {children}
    </div>
  );
}

export function Th({ children, className, title }: { children?: ReactNode; className?: string; title?: string }) {
  return (
    <th scope="col" className={cx(TH_CLASS, className)} title={title}>
      {children}
    </th>
  );
}

export function Td({
  children,
  className,
  colSpan,
  title,
}: {
  children?: ReactNode;
  className?: string;
  colSpan?: number;
  title?: string;
}) {
  return (
    <td className={cx(TD_CLASS, className)} colSpan={colSpan} title={title}>
      {children ?? <span className="text-muted">—</span>}
    </td>
  );
}

export function Tr({
  children,
  onClick,
  selected = false,
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  selected?: boolean;
  className?: string;
}) {
  return (
    <tr
      className={cx(onClick ? TR_CLICKABLE_CLASS : TR_CLASS, selected && TR_SELECTED_CLASS, className)}
      onClick={onClick}
      aria-selected={onClick ? selected : undefined}
    >
      {children}
    </tr>
  );
}
