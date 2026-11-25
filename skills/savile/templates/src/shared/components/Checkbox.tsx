// ─── Checkbox — a boolean with a label ───────────────────────────────────────
//
//   <Checkbox checked={notify} onChange={setNotify} label="Email me when it changes"
//             description="One message per change, never a digest." />
//
// A real <input type="checkbox"> (keyboard and screen readers work as
// expected), drawn with the theme: a 16px square, brand when checked.

import { useId, type ReactNode } from "react";

export function Checkbox({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className="group flex cursor-pointer items-start gap-2.5 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-brand disabled:cursor-not-allowed"
      />
      <span className="min-w-0">
        <span className="block text-sm text-ink">{label}</span>
        {description && <span className="block text-xs text-ink-soft">{description}</span>}
      </span>
    </label>
  );
}
