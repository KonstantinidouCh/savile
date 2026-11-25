// Tabs, a paged table with status badges, a list group, and the empty,
// error and loading states.

import { useState } from "react";
import { Button } from "../../../shared/components/Button";
import { Card } from "../../../shared/components/Card";
import { TableCard, TableScroll, Td, Th, Tr } from "../../../shared/components/DataTable";
import { EmptyState, ErrorState } from "../../../shared/components/EmptyState";
import { ListGroup, ListRow } from "../../../shared/components/ListGroup";
import { Pagination } from "../../../shared/components/Pagination";
import { Skeleton } from "../../../shared/components/Spinner";
import { StatusBadge } from "../../../shared/components/StatusBadge";
import { Tabs } from "../../../shared/components/Tabs";
import { useClientPagination } from "../../../shared/hooks/useClientPagination";
import { statusOptions } from "../../../shared/utils/statusAppearance";
import { GuideSection } from "./GuideSection";

const STATUSES = statusOptions().map((s) => s.value);
const ROWS = Array.from({ length: 47 }, (_, i) => ({
  id: i + 1,
  title: `Request ${String(i + 1).padStart(4, "0")}`,
  status: STATUSES[i % STATUSES.length],
  amount: ((i * 7919) % 9000) + 120,
}));

export function DataSection() {
  const [tab, setTab] = useState("all");
  const [selected, setSelected] = useState<number | null>(null);
  const { pageRows, offset, limit, total, setOffset } = useClientPagination(ROWS, tab);

  return (
    <>
      <GuideSection title="Status badges">
        <div className="flex flex-wrap gap-2">
          {[...STATUSES, "something_unknown"].map((s) => (
            <StatusBadge key={s} status={s} />
          ))}
        </div>
      </GuideSection>

      <GuideSection title="Table">
        <TableCard>
          <div className="px-4 pt-3">
            <Tabs tabs={[{ id: "all", label: "All", count: ROWS.length }, { id: "mine", label: "Mine" }]} value={tab} onChange={setTab} />
          </div>
          <TableScroll maxHeight={360}>
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <Th>Title</Th>
                  <Th>Status</Th>
                  <Th className="text-right">Amount</Th>
                </tr>
              </thead>
              <tbody>
                {pageRows.map((row) => (
                  <Tr key={row.id} onClick={() => setSelected(row.id)} selected={row.id === selected}>
                    <Td>{row.title}</Td>
                    <Td>
                      <StatusBadge status={row.status} />
                    </Td>
                    <Td className="text-right tabular-nums">{row.amount.toLocaleString()}</Td>
                  </Tr>
                ))}
              </tbody>
            </table>
          </TableScroll>
          <Pagination offset={offset} limit={limit} total={total} onChange={setOffset} />
        </TableCard>
      </GuideSection>

      <GuideSection title="List group">
        <div className="max-w-xl">
          <ListGroup title="Account">
            <ListRow label="Personal details" description="Name, email, phone" onClick={() => undefined} />
            <ListRow label="Language" value="English" />
            <ListRow label="Notifications" value="Email" onClick={() => undefined} />
          </ListGroup>
        </div>
      </GuideSection>

      <GuideSection title="Empty, error and loading">
        <div className="grid grid-cols-3 gap-3">
          <Card padding="none">
            <EmptyState
              title="No requests yet"
              description="Requests you submit appear here."
              action={<Button variant="primary">New request</Button>}
            />
          </Card>
          <Card padding="none">
            <ErrorState error={new Error("The server did not respond. Check your connection.")} onRetry={() => undefined} />
          </Card>
          <Card>
            <div className="flex flex-col gap-3">
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-8 w-1/3" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </Card>
        </div>
      </GuideSection>
    </>
  );
}
