/* eslint-disable react-refresh/only-export-components -- the hook belongs with its provider */
// ─── Toast — short confirmations and errors after an action ─────────────────
//
//   const toast = useToast();
//   toast.show("Draft saved");
//   toast.show("The file is larger than 10 MB. Choose a smaller file.", "error");
//
// Wrap the app in <ToastProvider> once (app/App.tsx). Toasts are for the result
// of something the user just did. Validation errors belong next to their field,
// not here. No exclamation marks, no emoji.

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cx } from "../utils/cx";

type ToastTone = "success" | "error" | "info";

interface ToastItem {
  id: number;
  message: string;
  tone: ToastTone;
  leaving: boolean;
}

const ToastContext = createContext<{ show: (message: string, tone?: ToastTone) => void }>({ show: () => {} });

export function useToast() {
  return useContext(ToastContext);
}

const VISIBLE_MS = 3500;
const LEAVE_MS = 150;
const TONE_DOT: Record<ToastTone, string> = {
  success: "bg-success-inverse",
  error: "bg-danger-inverse",
  info: "bg-muted",
};

let nextId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((all) => all.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
    window.setTimeout(() => setToasts((all) => all.filter((t) => t.id !== id)), LEAVE_MS);
  }, []);

  const show = useCallback(
    (message: string, tone: ToastTone = "success") => {
      const id = nextId++;
      setToasts((all) => [...all, { id, message, tone, leaving: false }]);
      window.setTimeout(() => dismiss(id), VISIBLE_MS);
    },
    [dismiss],
  );

  const value = useMemo(() => ({ show }), [show]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {createPortal(
        <div aria-live="polite" className="pointer-events-none fixed right-6 top-5 z-[600] flex flex-col gap-2">
          {toasts.map((t) => (
            <div
              key={t.id}
              role={t.tone === "error" ? "alert" : "status"}
              className={cx(
                "pointer-events-auto flex min-w-72 max-w-md items-center gap-3 rounded-panel bg-ink px-4 py-3 text-sm text-white shadow-overlay",
                t.leaving ? "animate-fade-out" : "animate-slide-in-right",
              )}
            >
              <span aria-hidden="true" className={cx("h-2 w-2 shrink-0 rounded-full", TONE_DOT[t.tone])} />
              <span className="flex-1">{t.message}</span>
              <button type="button" onClick={() => dismiss(t.id)} aria-label="Dismiss" className="text-white/60 hover:text-white">
                ×
              </button>
            </div>
          ))}
        </div>,
        document.body,
      )}
    </ToastContext.Provider>
  );
}
