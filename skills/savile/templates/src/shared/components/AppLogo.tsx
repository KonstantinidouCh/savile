// ─── AppLogo — the logo, wherever it appears ─────────────────────────────────
//
// One component so the logo is never an <img> scattered across screens with
// different sizes. Put the file in public/ (logo.svg) and set APP_NAME; until
// there is a file, the name is shown as a wordmark.

import { useState } from "react";

export const APP_NAME = "App name";
const LOGO_SRC = "/logo.svg";

export function AppLogo({ height = 28 }: { height?: number }) {
  const [missing, setMissing] = useState(false);
  if (missing) return <span className="text-base font-bold text-ink">{APP_NAME}</span>;
  return <img src={LOGO_SRC} alt={APP_NAME} style={{ height }} onError={() => setMissing(true)} />;
}
