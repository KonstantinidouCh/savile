// ─── useClientPagination — paging for a list the API returns whole ───────────
//
//   const { pageRows, offset, total, setOffset } = useClientPagination(matches, query);
//   <Pagination offset={offset} limit={PAGE_SIZE} total={total} onChange={setOffset} />
//
// Goes back to the first page when `resetKey` changes (a new filter or search),
// and never shows a page that no longer exists after rows disappear.

import { useMemo, useState } from "react";
import { PAGE_SIZE, clampOffset, pageOf } from "../utils/pagination";

export function useClientPagination<T>(rows: readonly T[], resetKey?: unknown) {
  const [state, setState] = useState({ offset: 0, resetKey });

  // Reset during render rather than in an effect, so the stale page never paints.
  let offset = state.offset;
  if (!Object.is(state.resetKey, resetKey)) {
    offset = 0;
    setState({ offset: 0, resetKey });
  }

  const total = rows.length;
  const safeOffset = clampOffset(offset, total);
  const pageRows = useMemo(() => pageOf(rows, safeOffset), [rows, safeOffset]);
  const setOffset = (next: number) => setState({ offset: next, resetKey });

  return { pageRows, offset: safeOffset, limit: PAGE_SIZE, total, setOffset };
}
