# Layout — screens, scrolling, tables, dialogs

Most layout bugs in a business app are scrolling bugs: two scrollbars, a table that pushes the pager off screen, a modal that scrolls away with the page, a dropdown clipped by its card. They come from a few rules being broken, so here are the rules.

## The app shell

```
┌────────────┬──────────────────────────────────────────┐
│            │ top bar (optional)                       │
│  sidebar   ├──────────────────────────────────────────┤
│  (fixed)   │ content pane  ← the only page scroller   │
│            │   <Screen> … </Screen>                   │
└────────────┴──────────────────────────────────────────┘
```

The shell is exactly the viewport's height. The sidebar never scrolls with the content. The **content pane** is the one element that scrolls a page. Navigation items are defined once in `app/navigation.ts`; the active item is a clear state (for example a filled pill in ink or brand), not just a slightly bolder label.

Starter: [../templates/src/app/AppShell.tsx](../templates/src/app/AppShell.tsx).

## Two kinds of screen

Every screen is wrapped in `<Screen>` and is one of two kinds. Decide which before you write it.

| Kind | `<Screen kind=…>` | Behaves | Use for |
|---|---|---|---|
| **Page** | `"page"` (default) | Grows with its content; the content pane scrolls it | Dashboards, detail views, forms, settings |
| **Fit screen** | `"fit"` | Exactly the pane's height; never scrolls as a page; its table or panes scroll inside | Lists and queues: a big table, a list beside a detail pane, an editor |

For a fit screen, the parts above the table (header, tabs, filters) keep their natural height, and the table takes what is left: `<TableCard fill>` + `<TableScroll fill>`. Nothing is measured, so a filter bar that wraps to two lines cannot cause a second scrollbar.

Three rules that make this work, each learned from a real bug:

1. **`min-h-0` on every flex child that must be allowed to shrink.** A flex item's minimum height is its content's height by default, so without `min-h-0` the content pane scrolls instead of the table. `<Screen kind="fit">` sets it; a nested flex column inside a fit screen needs it too.
2. **Never `h-[calc(100vh-…)]` for a screen.** The guess is always a few pixels wrong on some window, and a few pixels is a second scrollbar.
3. **Fit screens fade in without sliding** (`animate-fade-in`, not `animate-fade-in-up`). A transform animation leaves its start offset in the scroll container's overflow in some browsers: a second scrollbar with 8 px of travel.

## Tables

Every table is built from the `DataTable` shell:

```tsx
<TableCard fill>
  {/* optional toolbar: Tabs, filters */}
  <TableScroll fill>
    <table className="w-full border-collapse">
      <thead>
        <tr><Th>Name</Th><Th>Status</Th><Th className="text-right">Amount</Th></tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <Tr key={r.id} onClick={() => open(r.id)}>
            <Td>{r.name}</Td>
            <Td><StatusBadge status={r.status} /></Td>
            <Td className="text-right tabular-nums">{formatMoney(r.amount)}</Td>
          </Tr>
        ))}
      </tbody>
    </table>
  </TableScroll>
  <Pagination offset={offset} limit={PAGE_SIZE} total={total} onChange={setOffset} />
</TableCard>
```

- **Rows scroll inside `TableScroll`, never the page.** The header row is sticky; the pager stays visible under the rows.
- **On a page (not a fit screen)**, use `<TableScroll reserve={…}>` (a cap of the viewport minus the space around it) or `maxHeight` for a small panel.
- **Every table pages at `PAGE_SIZE` (20).** Server-paged lists send `limit: PAGE_SIZE`; lists the API returns whole use `useClientPagination(rows, resetKey)`. A table without a pager, or with its own page size, is a bug: the same list should look the same wherever it is opened.
- **Reset to the first page** when a filter or search changes (`resetKey`), and clamp to the last page that still exists when rows disappear.
- **The page number is in the URL**, with the filters, so Back returns to the same page.
- **No zebra striping.** Dividers separate rows; a hovered row turns raised; a clickable row also takes the shared hover class.
- **Numbers right-align and use `tabular-nums`.** Text left-aligns. Status is a `StatusBadge`. Empty cells show a muted dash (`—`), not nothing.
- **Loading:** `SkeletonRows` inside the `tbody` on first load; keep the previous page visible while the next one loads (`placeholderData: keepPreviousData`).
- **Empty:** an `EmptyState` inside the card, in place of the table.
- **Wide tables scroll sideways inside the card**, not the page.

## A list beside a detail pane

Queues, inboxes, teams, templates: a searchable, paged list on the left and the selected item on the right. Both panes are full height, each scrolls on its own, and the selected item's id is in the URL (`?selected=…`), so a link opens straight to it. Build it once as a shared `SplitPanes` component when the second screen needs it, and build every such screen from it.

## Dialogs and floating panels

- **A modal is rendered into `document.body` with a portal**, never in place. A `position: fixed` element inside a transformed ancestor (any element with an animation that used `transform`) is fixed to that ancestor, not to the window: the backdrop covers only part of the screen and scrolls with it. `Modal` handles this.
- **Dropdown panels and popovers are portaled too**, positioned from the trigger's bounding box and repositioned on scroll and resize. Otherwise any `overflow-hidden` card or table clips them. `useAnchoredPosition` does this for `Select` and `Popover`.
- **Z-index follows the scale** in [tokens.md](tokens.md#radius-shadow-z-index-motion): modals 500, toasts 600, portaled panels 1000 (so a select inside a modal opens above it).
- **A modal has one job.** Title, the content, a footer with one primary action and a secondary Cancel. Esc and the × close it. If it needs tabs and a scrollbar of its own, it should be a screen.

## Back, deep links and the URL

What a user is looking at belongs in the URL: the tab, the filters, the search text, the page, the selected item. Then:

- **Back returns to exactly where the user was**, including page 3 of a filtered list.
- **A link can be pasted to a colleague** and opens the same view.
- **Refresh does not lose work.**

Write state with `replace` while the user types (so Back is not flooded with one entry per keystroke) and `push` when they navigate. When a detail screen opens from a list, Back should go to the list as it was, not to the list's default view.

## Every state, every time

Each screen and each data area handles four states before the happy path, in this order:

1. **Loading** — skeletons shaped like the content on first load. A `Spinner` only for inline or secondary work (a button, a refresh).
2. **Error** — `ErrorState`: what failed in plain words, and a Retry when retrying can help.
3. **Empty** — `EmptyState`: an icon, why it is empty, and the action that fills it. "No results" for a search also offers to clear the search.
4. **Data** — including the long case: paged, truncated text with a tooltip, wide content scrolling inside its card.

## Responsive

Business apps are used on laptops first. Design for 1280 px wide and check 1024 px and 1440 px. Below 1024 px the sidebar collapses; tables scroll sideways inside their card; two-column forms become one column. Do not scale type with the viewport.
