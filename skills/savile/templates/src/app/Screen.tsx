// ─── Screen — every screen's root, and the one place its kind is decided ────
//
//   <Screen>…</Screen>            a page: grows with its content, the pane scrolls it
//   <Screen kind="fit">…</Screen> a fit screen: exactly the pane's height; its
//                                 table or panes scroll inside (TableCard fill)
//
// A fit screen needs min-h-0 so this flex child may shrink below its content;
// without it the pane scrolls instead of the table. It fades in without the
// slide: a transform animation leaves its offset in the scroll height, which
// shows as a second scrollbar with a few pixels of travel.

import type { ReactNode } from "react";
import { cx } from "../shared/utils/cx";

export function Screen({ kind = "page", children }: { kind?: "page" | "fit"; children: ReactNode }) {
  return (
    <div
      className={cx(
        "flex flex-col pb-6",
        kind === "fit" ? "min-h-0 flex-1 animate-fade-in" : "animate-fade-in-up",
      )}
    >
      {children}
    </div>
  );
}
