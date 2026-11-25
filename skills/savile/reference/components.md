# Components — one per concept, used everywhere

An app looks consistent when every screen is built from the same few parts, not when every developer tries to match a screenshot. So each UI concept has **exactly one** shared component, and screens compose them. "A hundred text fields with a hundred slightly different paddings" happens when screens write their own controls; it cannot happen when they cannot.

Starter implementations of everything below are in [../templates/src/shared/](../templates/src/shared/). They use only the theme, React and TypeScript.

## The inventory

| Component | File | Use for |
|---|---|---|
| `Button` | `components/Button.tsx` | Every button. `variant`: `primary` (the one main action of a view), `secondary` (default, every other action), `danger` (destructive confirmation), `ghost` (low-emphasis toolbar action). `size="sm"` for tables and toolbars. `loading` shows an inline spinner and disables it. |
| `IconButton` | `components/Button.tsx` | A round button with only an icon. `label` is required: it becomes the `aria-label` and the tooltip. |
| `Card` | `components/Card.tsx` | Every grouped surface. `onClick` makes the whole card a button with a hover lift; `selected` marks it active. Never a card inside a card. |
| `PageHeader` | `components/PageHeader.tsx` | The title row of a screen: heading, one-line description, actions on the right. |
| `Tabs` | `components/Tabs.tsx` | Switching between views of the same data. Keep the active tab in the URL. |
| `Field` | `components/Field.tsx` | The wrapper around **every** form control: label, required mark, hint, error. It gives its control an id and the right `aria-*` through context. |
| `TextInput`, `TextArea` | `components/TextInput.tsx` | Free text. Placed inside a `Field`, they pick up its id, error and description automatically. `readOnly` gets the dashed read-only look. |
| `Select` | `components/Select.tsx` | **Every** single-choice dropdown. Never a native `<select>`: it cannot be styled to match, and it looks different on every OS. Keyboard navigation, type-to-search, flips upward near the bottom of the screen, opens in a portal so cards and tables cannot clip it. A search box appears automatically above 6 options. |
| `Checkbox` | `components/Checkbox.tsx` | A boolean with a label, optionally a description. |
| `Modal` | `components/Modal.tsx` | Every dialog: portal to `document.body`, backdrop, Esc and × close, focus moved in and restored, body scroll locked, one primary action in the footer. |
| `Popover` | `components/Popover.tsx` | A small panel anchored to a trigger (a filter editor, a menu). Portaled, so `overflow-hidden` parents cannot clip it. |
| `TableCard`, `TableScroll`, `Th`, `Td`, `Tr` | `components/DataTable.tsx` | Every table. See [layout.md](layout.md#tables). |
| `Pagination` | `components/Pagination.tsx` | Under every table and paged list, at `PAGE_SIZE`. |
| `StatusBadge` | `components/StatusBadge.tsx` | Every status. Its look comes from `utils/statusAppearance.ts` and nowhere else. |
| `ListGroup`, `ListRow` | `components/ListGroup.tsx` | Settings-like lists: rows on one card with inset dividers, an icon, label, description, value, a chevron when the row opens something. Data with columns to compare is a table instead. |
| `EmptyState`, `ErrorState` | `components/EmptyState.tsx` | Nothing to show (icon, why it is empty, what to do), and a failed load (what happened, retry). Never plain text. |
| `Spinner`, `LoadingState`, `Skeleton`, `SkeletonRows` | `components/Spinner.tsx` | Skeletons for a first load; `Spinner` for inline or secondary work; `LoadingState` for a whole area. |
| `ToastProvider`, `useToast` | `components/Toast.tsx` | Short confirmations and errors after an action. Not for validation errors, which belong next to the field. |

Hooks and helpers the components rely on:

| | File | |
|---|---|---|
| `useAnchoredPosition` | `hooks/useAnchoredPosition.ts` | Fixed-position coordinates for a portaled panel, flipped upward when space is short. Shared by `Select` and `Popover`. |
| `useClientPagination` | `hooks/useClientPagination.ts` | Pages a list the API returns whole. |
| `useUrlState` | `hooks/useUrlState.ts` | One URL search parameter as state (`tab`, `q`, `page`, `selected`). |
| `PAGE_SIZE`, `pageOf`, `clampOffset` | `utils/pagination.ts` | The one page size and the arithmetic around it. |
| `statusAppearance` | `utils/statusAppearance.ts` | Status → label, tone, glyph, tooltip. |
| `cx` | `utils/cx.ts` | Joins class names, dropping falsy ones. |

The project's own `DESIGN.md` keeps the live version of this table, including any components the project has added.

## Rules for using them

- **Look before you build.** Before writing any control, surface or overlay, list `src/shared/components/` and read the header comment of the candidates.
- **Do not restate a component's styling.** `<Button variant="primary" className="px-6 rounded-lg bg-brand">` is a second button. `className` on a shared component is for layout around it (`ml-auto`, `w-full`, `self-start`), not for its look.
- **Extend, do not fork.** If `Select` needs a description under each option, add an optional prop to `Select`. Copying it into `features/x/MySelect.tsx` gives the app two selects that drift apart.
- **A screen never writes `<button className=…>`, `<input className=…>`, `<select>`, `<table>` or a `fixed inset-0` overlay.** Those are exactly the things the shared components exist for. The audit script flags them.
- **Forms are a column of `Field`s.** Labels above controls, one column unless fields are genuinely paired (first and last name). The submit button is the primary button at the bottom; Cancel is secondary next to it.
- **Errors appear next to the field** (the `Field` `error` prop, which also sets `aria-invalid` and turns the border red) and are written as what to fix: "Enter a date after the start date."
- **Read-only fields look read-only:** a dashed border, ink-soft text, a not-allowed cursor. A colour difference alone is not enough, because nobody notices a slightly different grey.

## Adding a shared component

Add one when a second feature needs the same thing, or when a concept is obviously app-wide (a date input, a user picker, a file upload). Then:

1. Put it in `src/shared/components/<Name>.tsx`, named export.
2. Start the file with a header comment: what it is, when to use it, a short usage example, and any decision a future reader would otherwise undo.
3. Use only theme tokens and the `ui-*` classes. Build on existing components (`Field` context, `useAnchoredPosition`, `Popover`) rather than re-solving their problems.
4. Make it accessible: real `<button>`s, labels, `aria-*` for state, keyboard support, a visible `focus-visible` ring.
5. Keep it under about 200 lines; split helpers into the same folder if it grows.
6. Add it to the style-guide screen and to the component table in `DESIGN.md`.
7. Replace the hand-rolled versions it supersedes in the same change, or list them as follow-up work. Two ways to do the same thing is the problem this solves.

See [commands/component.md](commands/component.md) for the full procedure.
