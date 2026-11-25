// ─── Button, IconButton — every button in the app ────────────────────────────
//
//   <Button variant="primary" onClick={save} loading={saving}>Save draft</Button>
//   <Button size="sm" icon={<PlusIcon />}>Add member</Button>
//   <IconButton label="Close" onClick={onClose}><CloseIcon /></IconButton>
//
// Variants: primary (the one main action of a view or dialog), secondary (the
// default — every other action), danger (a destructive confirmation), ghost
// (low-emphasis toolbar action). The look lives in components.css (ui-btn-*);
// do not restate it through className, which is for layout (ml-auto, w-full).
//
// The default is secondary on purpose: a primary button is a decision, so it
// has to be asked for. Buttons are sentence case and start with a verb.

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Spinner } from "./Spinner";
import { cx } from "../utils/cx";

export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: "ui-btn-primary",
  secondary: "ui-btn-secondary",
  danger: "ui-btn-danger",
  ghost: "ui-btn-ghost",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: "md" | "sm";
  /** Shows a spinner in place of the icon and disables the button. */
  loading?: boolean;
  /** A 16px line icon before the label. */
  icon?: ReactNode;
}

export function Button({
  variant = "secondary",
  size = "md",
  loading = false,
  icon,
  disabled,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx(VARIANT_CLASS[variant], size === "sm" && "ui-btn-sm", className)}
      {...rest}
    >
      {loading ? <Spinner size="sm" tone="current" /> : icon}
      {children}
    </button>
  );
}

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> {
  /** Required: read by screen readers and shown as the tooltip. */
  label: string;
  size?: "md" | "sm";
  children: ReactNode;
}

export function IconButton({ label, size = "md", className, children, type = "button", ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cx("ui-icon-btn", size === "sm" ? "h-8 w-8" : "h-10 w-10", className)}
      {...rest}
    >
      {children}
    </button>
  );
}
