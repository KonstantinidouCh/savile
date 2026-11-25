// ─── AppShell — sidebar and the content pane ─────────────────────────────────
//
// Exactly the viewport's height. The sidebar never scrolls with the content;
// the content pane is the one element that scrolls a page. A fit screen fills
// the pane instead (see Screen.tsx), which works only because the pane is a
// bounded flex column with min-h-0.
//
// The active nav item is a filled ink pill with on-colour text: a state you can
// see from across the room, not a slightly bolder label.

import { NavLink, Outlet } from "react-router-dom";
import { NAV_ITEMS } from "./navigation";
import { AppLogo } from "../shared/components/AppLogo";
import { cx } from "../shared/utils/cx";

export function AppShell() {
  return (
    <div className="flex h-screen min-h-0 bg-page">
      <aside className="z-[100] flex w-60 shrink-0 flex-col gap-6 border-r border-line px-3 py-5">
        <div className="px-3">
          <AppLogo />
        </div>
        <nav aria-label="Main" className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cx(
                  "flex items-center gap-3 rounded-button px-3 py-2 text-sm font-medium",
                  isActive ? "bg-ink text-white" : "ui-hover text-ink",
                )
              }
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
                strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={item.icon} />
              </svg>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto px-5 pt-5">
        <Outlet />
      </main>
    </div>
  );
}
