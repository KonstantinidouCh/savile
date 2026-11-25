// ─── useUrlState — one URL search parameter as state ─────────────────────────
//
// What the user is looking at (tab, filters, search text, page, selected item)
// lives in the URL, so Back returns to exactly that view, a link can be shared,
// and a refresh loses nothing.
//
//   const [tab, setTab] = useUrlState("tab", "open");
//   const [q, setQ] = useUrlState("q", "", { replace: true });   // typing: no history entry per key
//
// Setting the fallback value (or null) removes the parameter, so URLs stay short.
// Other parameters are kept. Setting one parameter usually means the page is
// stale, so pass `resetPage` to drop `page` at the same time.

import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

interface Options {
  /** Replace the current history entry instead of pushing a new one. */
  replace?: boolean;
  /** Also remove the `page` parameter (a new filter starts at page 1). */
  resetPage?: boolean;
}

export function useUrlState(
  key: string,
  fallback = "",
  options: Options = {},
): [string, (value: string | null) => void] {
  const [params, setParams] = useSearchParams();
  const value = params.get(key) ?? fallback;
  const { replace = false, resetPage = false } = options;

  const setValue = useCallback(
    (next: string | null) => {
      setParams(
        (current) => {
          const updated = new URLSearchParams(current);
          if (next === null || next === fallback) updated.delete(key);
          else updated.set(key, next);
          if (resetPage && key !== "page") updated.delete("page");
          return updated;
        },
        { replace },
      );
    },
    [key, fallback, replace, resetPage, setParams],
  );

  return [value, setValue];
}
