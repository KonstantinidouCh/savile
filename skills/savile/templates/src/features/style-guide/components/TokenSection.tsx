// Colour roles, the type scale and the radii, read from the theme.

import { COLOR_ROLES, type ColorRole } from "../../../shared/theme/tokens";
import { Card } from "../../../shared/components/Card";
import { GuideSection } from "./GuideSection";

const TYPE_SCALE = [
  { cls: "text-2xl font-bold", name: "2xl", use: "Key figures" },
  { cls: "text-xl font-bold", name: "xl", use: "Page headings" },
  { cls: "text-lg font-bold", name: "lg", use: "Section headings" },
  { cls: "text-base font-semibold", name: "base", use: "Card titles, emphasised body" },
  { cls: "text-sm", name: "sm", use: "Body text, controls, table cells" },
  { cls: "text-xs", name: "xs", use: "Captions, meta, table headers" },
];

const RADII = [
  { cls: "rounded-control", name: "control" },
  { cls: "rounded-panel", name: "panel" },
  { cls: "rounded-card", name: "card" },
  { cls: "rounded-button", name: "button" },
];

export function TokenSection() {
  return (
    <>
      <GuideSection title="Colour roles">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-3">
          {(Object.keys(COLOR_ROLES) as ColorRole[]).map((role) => (
            <div key={role} className="flex items-start gap-3">
              <span
                className="h-10 w-10 shrink-0 rounded-panel border border-line"
                style={{ background: `var(--color-${role})` }}
              />
              <span className="min-w-0">
                <span className="block font-mono text-xs text-ink">{role}</span>
                <span className="block text-xs text-ink-soft">{COLOR_ROLES[role]}</span>
              </span>
            </div>
          ))}
        </div>
      </GuideSection>

      <GuideSection title="Type scale">
        <Card>
          <div className="flex flex-col gap-3">
            {TYPE_SCALE.map((t) => (
              <div key={t.name} className="flex items-baseline gap-4">
                <span className="w-12 shrink-0 font-mono text-xs text-ink-soft">{t.name}</span>
                <span className={t.cls}>{t.use}</span>
              </div>
            ))}
          </div>
        </Card>
      </GuideSection>

      <GuideSection title="Corners">
        <div className="flex flex-wrap gap-4">
          {RADII.map((r) => (
            <div key={r.name} className="flex flex-col items-center gap-1">
              <span className={`h-16 w-24 border border-line bg-surface ${r.cls}`} />
              <span className="font-mono text-xs text-ink-soft">{r.name}</span>
            </div>
          ))}
        </div>
      </GuideSection>
    </>
  );
}
