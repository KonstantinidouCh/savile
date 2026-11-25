// ─── Pagination — the one page size, and the arithmetic around it ────────────
//
// Every table and paged list pages at PAGE_SIZE. When tables each chose their
// own size, the same list looked different depending on where it was opened.
//
// Server-paged lists send `offset` and `limit: PAGE_SIZE`. Lists the API returns
// whole page on the client with `useClientPagination`.

export const PAGE_SIZE = 20;

/** The rows on the page starting at `offset`. */
export function pageOf<T>(rows: readonly T[], offset: number, limit = PAGE_SIZE): T[] {
  return rows.slice(offset, offset + limit);
}

/** The last page that still exists once a list shrinks. */
export function clampOffset(offset: number, total: number, limit = PAGE_SIZE): number {
  if (total <= 0) return 0;
  const lastPageStart = Math.floor((total - 1) / limit) * limit;
  return Math.min(Math.max(0, offset), lastPageStart);
}

/** A `page` URL parameter (1-based, as people read it) as an offset. */
export function offsetFromPage(page: string | null, limit = PAGE_SIZE): number {
  const n = Number(page);
  return Number.isInteger(n) && n > 1 ? (n - 1) * limit : 0;
}

/** The `page` URL parameter for an offset; null (parameter removed) on page 1. */
export function pageFromOffset(offset: number, limit = PAGE_SIZE): string | null {
  const page = Math.floor(offset / limit) + 1;
  return page > 1 ? String(page) : null;
}
