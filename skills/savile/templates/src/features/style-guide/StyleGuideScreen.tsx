// ─── Style guide — every token and shared component on one page ─────────────
//
// The living reference: after a brand change, open /style-guide and every
// colour role, type size and component is shown with the new values. A new
// shared component is added here in the same change that creates it. This is
// also the page to screenshot for a critique.

import { Screen } from "../../app/Screen";
import { PageHeader } from "../../shared/components/PageHeader";
import { TokenSection } from "./components/TokenSection";
import { ControlsSection } from "./components/ControlsSection";
import { DataSection } from "./components/DataSection";

export function StyleGuideScreen() {
  return (
    <Screen>
      <PageHeader title="Style guide" description="Every token and shared component, as this app draws them." />
      <div className="flex flex-col gap-8">
        <TokenSection />
        <ControlsSection />
        <DataSection />
      </div>
    </Screen>
  );
}

