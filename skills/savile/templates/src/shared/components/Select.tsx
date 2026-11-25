// ─── Select — every single-choice dropdown ───────────────────────────────────
//
//   <Field label="Priority">
//     <Select value={priority} onChange={setPriority} options={PRIORITY_OPTIONS} />
//   </Field>
//
// Never a native <select>: it cannot be styled to match and looks different on
// every OS. This one has keyboard navigation (arrows, Home/End, Enter, Esc),
// type-to-search, a search box above SEARCH_THRESHOLD options, and a panel that
// is portaled (so a card or table with overflow-hidden cannot clip it) and flips
// upward near the bottom of the window. Inside a Field it takes its id and
// error state.

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { useFieldControl } from "./Field";
import { useAnchoredPosition } from "../hooks/useAnchoredPosition";
import { cx } from "../utils/cx";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
}

/** Above this many options a search box appears, unless `searchable` says otherwise. */
export const SEARCH_THRESHOLD = 6;
const PANEL_MAX_HEIGHT = 300;

interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  searchable?: boolean;
  id?: string;
  className?: string;
}

function matches(option: SelectOption, query: string): boolean {
  const q = query.trim().toLowerCase();
  return !q || `${option.label} ${option.description ?? ""}`.toLowerCase().includes(q);
}

export function Select({
  value,
  onChange,
  options,
  placeholder = "Select…",
  disabled = false,
  searchable,
  id,
  className,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const control = useFieldControl(id);
  const position = useAnchoredPosition(triggerRef, open, PANEL_MAX_HEIGHT);
  const withSearch = searchable ?? options.length > SEARCH_THRESHOLD;
  const selected = options.find((o) => o.value === value);
  const visible = useMemo(() => options.filter((o) => matches(o, query)), [options, query]);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  const openWith = (initialQuery = "") => {
    if (disabled) return;
    setQuery(initialQuery);
    const current = options.findIndex((o) => o.value === value);
    setActive(initialQuery || current < 0 ? 0 : current);
    setOpen(true);
  };

  const choose = (option: SelectOption | undefined) => {
    if (!option) return;
    onChange(option.value);
    close();
  };

  // Close on a click outside the trigger and the panel.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!triggerRef.current?.contains(target) && !panelRef.current?.contains(target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  // Keep the highlighted option in view.
  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const onKeyDown = (e: KeyboardEvent) => {
    const inSearch = e.target instanceof HTMLInputElement;
    if (!open) {
      if (["Enter", " ", "ArrowDown"].includes(e.key)) {
        e.preventDefault();
        openWith();
      } else if (withSearch && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        openWith(e.key);
      }
      return;
    }
    const last = visible.length - 1;
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i < last ? i + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i > 0 ? i - 1 : last));
    } else if (e.key === "Enter" || (e.key === " " && !inSearch)) {
      e.preventDefault();
      choose(visible[active]);
    } else if ((e.key === "Home" || e.key === "End") && !inSearch) {
      e.preventDefault();
      setActive(e.key === "Home" ? 0 : last);
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  const panel = open && position && (
    <div
      ref={panelRef}
      className="fixed z-[1000] flex animate-scale-in flex-col overflow-hidden rounded-panel border border-line bg-raised shadow-overlay"
      style={{
        left: position.left,
        width: position.width,
        maxHeight: Math.min(PANEL_MAX_HEIGHT, position.space),
        ...(position.upward ? { bottom: window.innerHeight - position.top } : { top: position.top }),
      }}
    >
      {withSearch && (
        <div className="shrink-0 border-b border-line p-2">
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Search…"
            aria-label="Search options"
            className="ui-input py-1.5"
          />
        </div>
      )}
      <div role="listbox" className="min-h-0 flex-1 overflow-y-auto py-1">
        {visible.length === 0 && (
          <p className="px-3 py-3 text-center text-sm text-ink-soft">{query ? "No matches" : "No options"}</p>
        )}
        {visible.map((option, index) => {
          const isSelected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={isSelected}
              data-index={index}
              onMouseEnter={() => setActive(index)}
              onClick={() => choose(option)}
              className={cx(
                "flex w-full items-start gap-2 px-3 py-2 text-left text-sm",
                index === active && "bg-surface",
                isSelected || index === active ? "text-brand" : "text-ink",
                isSelected && "font-medium",
              )}
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate">{option.label}</span>
                {option.description && <span className="block truncate text-xs text-ink-soft">{option.description}</span>}
              </span>
              {isSelected && <CheckIcon />}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openWith())}
        onKeyDown={onKeyDown}
        className={cx(
          "ui-input flex items-center justify-between gap-2 text-left",
          open && "border-brand ring-2 ring-brand/20",
          !disabled && "cursor-pointer",
          className,
        )}
        {...control}
      >
        <span className={cx("truncate", selected ? "text-ink" : "text-muted")}>{selected?.label ?? placeholder}</span>
        <ChevronIcon open={open} />
      </button>
      {panel && createPortal(panel, document.body)}
    </>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"
      className={cx("shrink-0 text-ink-soft transition-transform duration-150", open && "rotate-180")}>
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="mt-0.5 shrink-0">
      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
