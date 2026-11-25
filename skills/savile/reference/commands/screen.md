# screen — build a new screen

Goal: a screen that looks like the rest of the app without any styling of its own, with its data layer in place and every state designed.

## Steps

1. **Read `DESIGN.md`** and list `src/shared/components/`.
2. **Decide the kind:** a **page** (grows, the pane scrolls it: dashboards, details, forms) or a **fit screen** (exactly the viewport, tables scroll inside: lists, queues, master–detail). See [../layout.md](../layout.md#two-kinds-of-screen).
3. **Sketch it in words first** and, for anything non-trivial, show the user before writing code:
   - What is the one thing the user comes here to do? That is the primary action.
   - What data, from which endpoint? What is the empty case, the error case, the long case?
   - What state belongs in the URL (tab, filters, page, selection)?
4. **Data layer** in the feature folder: `types.ts` (API response and domain types), `<feature>Api.ts` (the calls), `use<Feature>.ts` (TanStack Query hooks; mutations invalidate what they change).
5. **Compose the screen** from shared components only: `Screen` › `PageHeader` › `Tabs` / filters › `Card` or `TableCard` › `Pagination`. Guard clauses first: loading, error, empty, then data.
6. **Split** anything past about 200 lines into `features/<feature>/components/`. Anything a second feature would want goes to `shared/` instead.
7. **Register** the route and, if it is a top-level destination, the nav item in `app/navigation.ts`.
8. **Check:** audit on the new files, lint, build. Open the screen with real or mock data in each state (loading, empty, error, one row, many rows) and look at it against [../taste.md](../taste.md#the-test-before-handing-off).

## Skeleton

```tsx
export function ProjectsScreen() {
  const [page, setPage] = useUrlState("page", "1");
  const offset = offsetFromPage(page);
  const { data, isLoading, error, refetch } = useProjects({ offset });

  return (
    <Screen kind="fit">
      <PageHeader title="Projects" description="Every project you own or follow." />
      <ProjectsTable
        rows={data?.items ?? []}
        total={data?.total ?? 0}
        offset={offset}
        loading={isLoading}
        error={error}
        onRetry={refetch}
        onPage={(o) => setPage(pageFromOffset(o))}
      />
    </Screen>
  );
}
```

The full worked version is [../../templates/examples/feature-projects/](../../templates/examples/feature-projects/).
