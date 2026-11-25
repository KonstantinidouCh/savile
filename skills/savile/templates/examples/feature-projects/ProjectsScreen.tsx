// ─── Projects — a worked example of a fit screen ────────────────────────────
//
// Composition only: the screen reads URL state, calls one hook, and hands the
// result to the table. No fetch, no styling of its own. Tab, search and page
// live in the URL, so Back and shared links return to exactly this view.

import { Screen } from "../../app/Screen";
import { Button } from "../../shared/components/Button";
import { PageHeader } from "../../shared/components/PageHeader";
import { Tabs } from "../../shared/components/Tabs";
import { TextInput } from "../../shared/components/TextInput";
import { useUrlState } from "../../shared/hooks/useUrlState";
import { offsetFromPage, pageFromOffset } from "../../shared/utils/pagination";
import { ProjectsTable } from "./components/ProjectsTable";
import { useProjects } from "./useProjects";

const TABS = [
  { id: "running", label: "Active" },
  { id: "completed", label: "Completed" },
  { id: "all", label: "All" },
];

export function ProjectsScreen() {
  const [tab, setTab] = useUrlState("tab", "running", { resetPage: true });
  const [q, setQ] = useUrlState("q", "", { replace: true, resetPage: true });
  const [page, setPage] = useUrlState("page", "1");
  const offset = offsetFromPage(page);

  const { data, isLoading, error, refetch } = useProjects({
    offset,
    status: tab === "all" ? undefined : tab,
    q: q || undefined,
  });

  return (
    <Screen kind="fit">
      <PageHeader
        title="Projects"
        description="Every project you own or follow."
        actions={<Button variant="primary">New project</Button>}
      />
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <Tabs tabs={TABS} value={tab} onChange={setTab} />
        <TextInput
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search projects"
          aria-label="Search projects"
          className="w-64"
        />
      </div>
      <ProjectsTable
        rows={data?.items ?? []}
        total={data?.total ?? 0}
        offset={offset}
        loading={isLoading}
        error={error}
        searching={Boolean(q)}
        onRetry={() => void refetch()}
        onClearSearch={() => setQ(null)}
        onPage={(next) => setPage(pageFromOffset(next))}
      />
    </Screen>
  );
}
