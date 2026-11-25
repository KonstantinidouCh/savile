// ─── PageHeader — the title row of a screen ─────────────────────────────────
//
//   <PageHeader
//     title="Projects"
//     description="Every project you own or follow."
//     actions={<Button variant="primary">New project</Button>}
//   />
//
// One heading (text-xl, bold, ink — not brand), one optional sentence under it,
// actions on the right. No icon tile, no eyebrow label, no gradient.

import type { ReactNode } from "react";

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        <h1 className="text-xl font-bold text-ink">{title}</h1>
        {description && <p className="mt-0.5 text-sm text-ink-soft">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </header>
  );
}
