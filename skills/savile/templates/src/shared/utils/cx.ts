// ─── cx — join class names, dropping the falsy ones ──────────────────────────
//
//   cx("ui-btn", size === "sm" && "ui-btn-sm", className)
//
// A dependency-free stand-in for clsx. Note that it does not resolve conflicts:
// "text-ink text-brand" keeps both, and the stylesheet order decides. Shared
// components therefore pick one class per property themselves instead of
// expecting a caller's className to override them.

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
