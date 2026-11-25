// ─── EmptyState, ErrorState — when there is nothing to show ─────────────────
//
//   <EmptyState title="No projects yet"
//     description="Projects you create or join appear here."
//     action={<Button variant="primary" onClick={create}>New project</Button>} />
//
//   <ErrorState error={error} onRetry={refetch} />
//
// Never plain text. An empty state says why it is empty and offers the action
// that fills it; a search with no results offers to clear the search. An error
// says what failed in plain words and offers a retry when one can help.

import type { ReactNode } from "react";
import { Button } from "./Button";

interface EmptyStateProps {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  /** A line icon; the default is a dashed empty box. */
  icon?: ReactNode;
}

export function EmptyState({ title, description, action, icon }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center">
      <span className="mb-1 text-muted">{icon ?? <EmptyBoxIcon />}</span>
      <p className="text-base font-semibold text-ink">{title}</p>
      {description && <p className="max-w-md text-sm text-ink-soft">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

/** Turns whatever was thrown into a sentence a user can read. */
function describe(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  return "The data could not be loaded.";
}

export function ErrorState({ error, onRetry, title = "Could not load this" }: { error: unknown; onRetry?: () => void; title?: string }) {
  return (
    <EmptyState
      title={title}
      description={describe(error)}
      icon={<ErrorIcon />}
      action={onRetry && <Button onClick={onRetry}>Try again</Button>}
    />
  );
}

function EmptyBoxIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5"
      strokeDasharray="3 3" strokeLinecap="round" aria-hidden="true">
      <rect x="6" y="10" width="28" height="22" rx="4" />
      <path d="M6 18h28" />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="20" cy="20" r="14" strokeDasharray="3 3" />
      <path d="M20 13v9M20 27v.5" />
    </svg>
  );
}
