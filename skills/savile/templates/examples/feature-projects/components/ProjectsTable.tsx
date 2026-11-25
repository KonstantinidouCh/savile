// The projects table, with every state: loading (skeleton rows), error,
// empty (different for a search with no results), and data. Guard clauses
// first, the happy path last.

import { Button } from "../../../shared/components/Button";
import { TableCard, TableScroll, Td, Th, Tr } from "../../../shared/components/DataTable";
import { EmptyState, ErrorState } from "../../../shared/components/EmptyState";
import { Pagination } from "../../../shared/components/Pagination";
import { SkeletonRows } from "../../../shared/components/Spinner";
import { StatusBadge } from "../../../shared/components/StatusBadge";
import { PAGE_SIZE } from "../../../shared/utils/pagination";
import type { Project } from "../types";

interface ProjectsTableProps {
  rows: Project[];
  total: number;
  offset: number;
  loading: boolean;
  error: unknown;
  searching: boolean;
  onRetry: () => void;
  onClearSearch: () => void;
  onPage: (offset: number) => void;
}

const dateFormat = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", year: "numeric" });

export function ProjectsTable({ rows, total, offset, loading, error, searching, onRetry, onClearSearch, onPage }: ProjectsTableProps) {
  if (error) {
    return (
      <TableCard>
        <ErrorState error={error} onRetry={onRetry} />
      </TableCard>
    );
  }

  if (!loading && rows.length === 0) {
    const empty = searching
      ? { title: "No matching projects", description: "Try a different search.", action: <Button onClick={onClearSearch}>Clear search</Button> }
      : { title: "No projects yet", description: "Projects you create or join appear here.", action: <Button variant="primary">New project</Button> };
    return (
      <TableCard>
        <EmptyState {...empty} />
      </TableCard>
    );
  }

  return (
    <TableCard fill>
      <TableScroll fill>
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <Th>Name</Th>
              <Th>Owner</Th>
              <Th>Status</Th>
              <Th className="text-right">Updated</Th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <SkeletonRows cols={4} />
            ) : (
              rows.map((p) => (
                <Tr key={p.id} onClick={() => undefined /* navigate to the detail screen */}>
                  <Td className="font-medium">{p.name}</Td>
                  <Td>{p.owner}</Td>
                  <Td>
                    <StatusBadge status={p.status} />
                  </Td>
                  <Td className="text-right tabular-nums text-ink-soft">{dateFormat.format(new Date(p.updatedAt))}</Td>
                </Tr>
              ))
            )}
          </tbody>
        </table>
      </TableScroll>
      <Pagination offset={offset} limit={PAGE_SIZE} total={total} onChange={onPage} />
    </TableCard>
  );
}
