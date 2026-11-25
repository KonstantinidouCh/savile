# Definition of done — frontend

Go through this before handing off any frontend change. Report what you checked and what you ran.

## Structure

- [ ] Shared logic is in `shared/`, feature logic in its feature folder; nothing imported from a sibling feature.
- [ ] Components never call the network; data comes through a hook, the hook through a service, the service through `api/client`.
- [ ] No component over about 200 lines; one responsibility per file.
- [ ] No prop drilling past two levels; no nested ternaries or business logic in JSX.
- [ ] Every prop, API response and store is typed; no unexplained `any`.
- [ ] Shareable view state (tab, filters, search, page, selection) is in the URL.

## Tokens

- [ ] No hex, `rgb()` or `hsl()` outside `src/shared/theme/`.
- [ ] No arbitrary colour, size or shadow classes (`bg-[#…]`, `text-[13px]`, `shadow-[…]`).
- [ ] Only the six text sizes; sentence-case labels; uppercase only in table headers.
- [ ] Brand colour used only for its job list (primary action, active/selected, focus, links, hover, progress).
- [ ] Any new colour role or token is in `theme.css`, `tokens.ts`, the style guide and `DESIGN.md`.

## Components

- [ ] Every button is `Button`/`IconButton`, every control sits in a `Field`, every dropdown is `Select`, every dialog is `Modal`.
- [ ] No hand-rolled `<button className>`, `<input className>`, `<select>`, `<table>` or `fixed inset-0` overlay in a screen.
- [ ] No styling restated on a shared component through `className` (layout classes only).
- [ ] A new shared component has a header comment, is in the style guide and in `DESIGN.md`.

## Layout and states

- [ ] The screen is declared `page` or `fit`; a fit screen's table uses `fill`; no `h-[calc(100vh-…)]`.
- [ ] Every table uses the `DataTable` shell, scrolls inside, and has `Pagination` at `PAGE_SIZE`.
- [ ] Loading (skeleton on first load), empty (icon + why + action) and error (what + retry) states exist.
- [ ] Modals and floating panels are portaled; z-index follows the scale.
- [ ] Keyboard: everything clickable is reachable with Tab, has a visible focus ring, and dialogs close with Esc.

## Taste

- [ ] Nothing from the "AI tells" table in [taste.md](taste.md).
- [ ] Copy is plain: verb-first buttons, no marketing words, no emoji, no exclamation marks, errors say what to do.
- [ ] If the task was a rearrangement, existing components and styling were left as they were.

## Commands

```bash
node "${CLAUDE_SKILL_DIR}/scripts/audit.mjs" <changed files or src>   # zero errors
npm run lint                                                          # zero warnings
npm run build                                                         # passes
```

If the theme changed, also run `node "${CLAUDE_SKILL_DIR}/scripts/contrast.mjs" src/shared/theme/theme.css`.
