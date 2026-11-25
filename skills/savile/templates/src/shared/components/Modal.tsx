// ─── Modal — every dialog ────────────────────────────────────────────────────
//
//   <Modal open={open} onClose={close} title="Reject request"
//     footer={<>
//       <Button onClick={close}>Cancel</Button>
//       <Button variant="danger" onClick={reject} loading={saving}>Reject</Button>
//     </>}>
//     <Field label="Reason" required><TextArea … /></Field>
//   </Modal>
//
// Rendered into document.body. Rendered in place, a `position: fixed` overlay
// inside any transformed ancestor (an element mid- or post-animation) is fixed
// to that ancestor, not the window: the backdrop covers part of the screen and
// scrolls with it. Esc and × close it, focus moves into it and back to the
// trigger afterwards, the page behind does not scroll. One primary action, in
// the footer. If it needs tabs and its own scrollbar, it should be a screen.

import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { IconButton } from "./Button";
import { cx } from "../utils/cx";

const WIDTH = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-3xl" } as const;
const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  /** Actions, right-aligned: secondary first, the one primary last. */
  footer?: ReactNode;
  size?: keyof typeof WIDTH;
  /** Set while saving, so Esc and the backdrop cannot discard the work. */
  dismissible?: boolean;
}

export function Modal({ open, onClose, title, children, footer, size = "md", dismissible = true }: ModalProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Focus in on open, back to the trigger on close; lock the page scroll.
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    // An explicit data-autofocus first, then the first control in the body (not
    // the × button), then the panel itself.
    const panel = panelRef.current;
    const first =
      panel?.querySelector<HTMLElement>("[data-autofocus]") ??
      bodyRef.current?.querySelector<HTMLElement>(FOCUSABLE) ??
      panel;
    first?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open || !dismissible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, dismissible, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[500] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 animate-fade-in bg-black/40 backdrop-blur-sm"
        onClick={dismissible ? onClose : undefined}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cx(
          "relative flex max-h-full w-full animate-scale-in flex-col rounded-card bg-page shadow-modal outline-none",
          WIDTH[size],
        )}
      >
        <header className="flex items-start justify-between gap-3 px-5 pb-2 pt-5">
          <h2 id={titleId} className="text-lg font-bold text-ink">
            {title}
          </h2>
          <IconButton label="Close" size="sm" onClick={onClose} disabled={!dismissible} className="border-transparent">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </IconButton>
        </header>
        <div ref={bodyRef} className="min-h-0 flex-1 overflow-y-auto px-5 py-2">
          {children}
        </div>
        {footer && <footer className="flex justify-end gap-2 px-5 pb-5 pt-3">{footer}</footer>}
      </div>
    </div>,
    document.body,
  );
}
