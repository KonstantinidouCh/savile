/* eslint-disable react-refresh/only-export-components -- the hook belongs with its provider */
// ─── Field — the wrapper around every form control ──────────────────────────
//
//   <Field label="Title" required error={errors.title} hint="Shown to approvers">
//     <TextInput value={title} onChange={(e) => setTitle(e.target.value)} />
//   </Field>
//
// Label above the control, a required mark, a hint, and an error under it.
// Field gives its control an id, aria-invalid and aria-describedby through
// context, so a control inside a Field needs none of them: TextInput, TextArea
// and Select read them with useFieldControl(). That is how every form in the
// app gets the same label spacing, error colour and accessibility for free.
//
// Errors say what to fix ("Enter a date after the start date"), not that
// something is wrong.

import { createContext, useContext, useId, type ReactNode } from "react";

interface FieldContextValue {
  id: string;
  invalid: boolean;
  describedBy: string | undefined;
  required: boolean;
}

const FieldContext = createContext<FieldContextValue | null>(null);

/** For form controls: the id and aria attributes of the Field around them. */
export function useFieldControl(ownId?: string) {
  const field = useContext(FieldContext);
  return {
    id: ownId ?? field?.id,
    "aria-invalid": field?.invalid || undefined,
    "aria-describedby": field?.describedBy,
    "aria-required": field?.required || undefined,
  };
}

interface FieldProps {
  label: ReactNode;
  children: ReactNode;
  hint?: ReactNode;
  /** The message to show; also marks the control invalid. */
  error?: string | null;
  required?: boolean;
  /** Use when the control renders its own label (a checkbox). */
  hideLabel?: boolean;
  className?: string;
}

export function Field({ label, children, hint, error, required = false, hideLabel = false, className }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <FieldContext.Provider value={{ id, invalid: Boolean(error), describedBy, required }}>
      <div className={className}>
        <label htmlFor={id} className={hideLabel ? "sr-only" : "mb-1 block text-sm font-medium text-ink"}>
          {label}
          {required && (
            <span className="ml-0.5 text-danger" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {children}
        {error && (
          <p id={errorId} className="mt-1 text-xs text-danger">
            {error}
          </p>
        )}
        {hint && !error && (
          <p id={hintId} className="mt-1 text-xs text-ink-soft">
            {hint}
          </p>
        )}
      </div>
    </FieldContext.Provider>
  );
}
