// ─── Tabs — switch between views of the same data ────────────────────────────
//
//   const [tab, setTab] = useUrlState("tab", "open", { resetPage: true });
//   <Tabs tabs={[{ id: "open", label: "Open", count: 12 }, { id: "closed", label: "Closed" }]}
//         value={tab} onChange={setTab} />
//
// Keep the active tab in the URL so Back and shared links return to it. The
// active tab is a brand underline and ink text; the others are ink-soft and
// take the app-wide hover. Counts are neutral, never coloured.

import { cx } from "../utils/cx";

export interface TabItem {
  id: string;
  label: string;
  count?: number;
}

export function Tabs({
  tabs,
  value,
  onChange,
  label = "Views",
}: {
  tabs: TabItem[];
  value: string;
  onChange: (id: string) => void;
  /** Accessible name of the tab list. */
  label?: string;
}) {
  return (
    <div role="tablist" aria-label={label} className="flex gap-5 border-b border-line">
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={cx(
              "-mb-px flex items-center gap-1.5 border-b-2 py-2 text-sm font-semibold",
              active ? "border-brand text-ink" : "ui-hover border-transparent text-ink-soft",
            )}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span className="rounded-button bg-surface px-1.5 text-xs font-medium tabular-nums text-ink-soft">
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
