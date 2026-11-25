# component — add or extend a shared component

Goal: the app gains a capability without gaining a second way to do something it can already do.

## 1. Is there one already?

- List `src/shared/components/` and read the header comments.
- Search the codebase for the **concept**, not the name: a date picker may be called `DateInput`, `DateField`, `Calendar` or be inlined in a form. Search for `type="date"`, `role="dialog"`, `aria-haspopup`, `<table`, the domain word.
- If a shared component is close, **extend it with an optional prop** whose default keeps every current caller unchanged. Stop here.
- If several feature-local versions exist, the new shared component replaces them; list them now.

## 2. Design the API

- Props are the smallest set that covers the real uses you found. No props "for later".
- Controlled where it holds a value (`value` + `onChange`); the parent owns the state.
- Visual variants are a closed union (`variant: "primary" | "secondary"`), never free class strings.
- `className` is for layout around the component, documented as such.
- Form controls read `Field` context (`useFieldControl`) for id, `aria-invalid` and `aria-describedby`, so they behave like every other control.
- Floating panels use `useAnchoredPosition` and a portal.

## 3. Build it

- File `src/shared/components/<Name>.tsx`, named export, under about 200 lines.
- Header comment: what it is, when to use it (and when not), a usage example, any decision a later reader might undo by mistake.
- Theme tokens and `ui-*` classes only. No hex, no arbitrary sizes, no new radii.
- Accessible: semantic elements, labels, keyboard support (Enter/Space, arrows for lists, Esc to close), `focus-visible` ring, `aria-*` for expanded, selected, busy and invalid states.
- States: disabled, read-only, loading, error, empty, as applicable.

## 4. Make it the only one

- Add it to the style-guide screen with each variant and state.
- Add it to the component table in `DESIGN.md`.
- Replace the hand-rolled versions found in step 1, in this change if small, otherwise as a listed follow-up phase.
- Run audit, lint and build.
