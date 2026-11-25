// ─── useAnchoredPosition — where a portaled panel goes ───────────────────────
//
// A dropdown or popover rendered in place is clipped by any ancestor with
// overflow-hidden (cards, tables, scroll panes). So panels are portaled to
// document.body with fixed coordinates taken from the trigger's bounding box.
// This hook computes them, flips the panel upward when there is not enough room
// below, and follows the trigger on resize and on scroll of any ancestor
// (capture phase). Shared by Select and Popover.

import { useLayoutEffect, useState, type RefObject } from "react";

export interface AnchoredPosition {
  top: number;
  left: number;
  width: number;
  /** The panel opens above the trigger. */
  upward: boolean;
  /** Room available for the panel in its direction, in px. */
  space: number;
}

const GAP = 4;
const EDGE = 8;

export function useAnchoredPosition(
  triggerRef: RefObject<HTMLElement | null>,
  open: boolean,
  panelHeight: number,
  minWidth = 0,
): AnchoredPosition | null {
  const [position, setPosition] = useState<AnchoredPosition | null>(null);

  useLayoutEffect(() => {
    if (!open) return;
    // Measuring the trigger is reading an external system (the DOM layout), the
    // one job a layout effect exists for; it runs before paint, so the panel
    // never flashes at a stale position.
    const update = () => {
      const el = triggerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const below = window.innerHeight - rect.bottom - GAP - EDGE;
      const above = rect.top - GAP - EDGE;
      const upward = below < panelHeight && above > below;
      const width = Math.max(rect.width, minWidth);
      const left = Math.max(EDGE, Math.min(rect.left, window.innerWidth - width - EDGE));
      setPosition({
        top: upward ? rect.top - GAP : rect.bottom + GAP,
        left,
        width,
        upward,
        space: upward ? above : below,
      });
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, panelHeight, minWidth, triggerRef]);

  // Closed means no position; derived here rather than reset inside the effect.
  return open ? position : null;
}
