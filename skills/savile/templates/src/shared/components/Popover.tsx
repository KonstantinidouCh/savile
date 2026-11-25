// ─── Popover — a small panel anchored to a trigger ──────────────────────────
//
//   <Popover open={open} onClose={() => setOpen(false)}
//     trigger={<Button size="sm" onClick={() => setOpen((o) => !o)}>Status</Button>}>
//     <StatusFilterEditor … />
//   </Popover>
//
// For filter editors, menus and small pickers. Portaled to document.body and
// positioned from the trigger (useAnchoredPosition), so overflow-hidden cards
// and tables cannot clip it. Closes on Esc and on a click outside. A panel that
// holds a native date picker can pass closeOnOutsideClick={false}: the browser
// draws that picker in a layer a click handler sees as "outside".

import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useAnchoredPosition } from "../hooks/useAnchoredPosition";

const PANEL_HEIGHT_ESTIMATE = 280;

interface PopoverProps {
  open: boolean;
  onClose: () => void;
  trigger: ReactNode;
  children: ReactNode;
  minWidth?: number;
  closeOnOutsideClick?: boolean;
}

export function Popover({ open, onClose, trigger, children, minWidth = 220, closeOnOutsideClick = true }: PopoverProps) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const position = useAnchoredPosition(triggerRef, open, PANEL_HEIGHT_ESTIMATE, minWidth);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (closeOnOutsideClick && !triggerRef.current?.contains(target) && !panelRef.current?.contains(target)) onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, closeOnOutsideClick]);

  return (
    <>
      <div ref={triggerRef} className="inline-block">
        {trigger}
      </div>
      {open &&
        position &&
        createPortal(
          <div
            ref={panelRef}
            className="fixed z-[1000] animate-scale-in overflow-auto rounded-panel border border-line bg-raised shadow-overlay"
            style={{
              left: position.left,
              minWidth,
              maxHeight: position.space,
              ...(position.upward ? { bottom: window.innerHeight - position.top } : { top: position.top }),
            }}
          >
            {children}
          </div>,
          document.body,
        )}
    </>
  );
}
