---
name: savile
description: Build and change React + TypeScript + Tailwind frontends that are structured correctly and do not look AI-generated. One token file for every colour, size, radius and shadow; one shared component per concept (Button, Field, Select, DataTable, Modal…); feature folders with a clean data layer; deliberate, restrained visual design. Use for any React UI work — a new app, a new screen or component, a restyle, a palette or brand change, or a review of existing frontend code. Commands - init (set up a project or retrofit one), brand (derive the look from a palette, logo or screenshots), audit (find rule violations), screen, component, critique (visual review).
argument-hint: "[init | brand | audit | screen | component | critique] [target or brand inputs]"
---

# Savile

A way of building React frontends where **every visual decision is made once, in one place, and every screen is assembled from the same parts**. Change the palette file and the whole app re-skins. Add a screen and it looks like the rest of the app without anyone trying.

This skill is written for you, the agent, and for the engineers reading over your shoulder. Every rule has a reason. When a rule seems wrong for a project, say so and ask; do not quietly break it.

## Commands

The first word of the arguments picks a mode. Read that mode's file before doing anything else.

| Mode | Read | What it does |
|---|---|---|
| `init` | [reference/commands/init.md](reference/commands/init.md) | New project: scaffold tokens, shared components and folders. Existing project: audit and propose a phased migration. Writes `DESIGN.md`. |
| `brand` | [reference/commands/brand.md](reference/commands/brand.md) | Turn a palette, a logo or screenshots of another app into tokens. Changes `DESIGN.md` and the theme file only. |
| `audit` | [reference/commands/audit.md](reference/commands/audit.md) | Run the rule checker, add what a script cannot see, report with file:line and a fix plan. |
| `screen` | [reference/commands/screen.md](reference/commands/screen.md) | Build a new screen from shared components, with every state designed. |
| `component` | [reference/commands/component.md](reference/commands/component.md) | Add or extend a shared component without creating a second version of one that exists. |
| `critique` | [reference/commands/critique.md](reference/commands/critique.md) | Review screenshots or a running screen for UX problems and the AI look. |
| *(none)* | this file | Apply the rules below to whatever frontend task is in progress. |

## Before you write any UI code

1. **Read the project's `DESIGN.md`** (repo root, or the frontend root). It records this project's palette, type, shape, density, voice and component inventory, and why. If there is none, the project has not been set up: for a one-line fix, follow the conventions already in the code; for anything bigger, suggest `init` first.
2. **List `src/shared/components/`** and read the header comment of each component you might need. Use what exists. If something is 80% right, extend it with a prop. Do not write a second one.
3. **Read [reference/taste.md](reference/taste.md) before any visual decision**: a new screen, a layout change, a colour, an icon, an empty state, a label.

## The rules

These ten are not negotiable. The reference files explain each one in full.

1. **One theme file defines every token.** Colours, type sizes, fonts, radii, shadows and motion live in `src/shared/theme/theme.css` and nowhere else. Code that needs a value imports it from `src/shared/theme/tokens.ts`, which points at the same variables. Never write a hex, `rgb()` or `hsl()` value anywhere else, and never an arbitrary class such as `bg-[#123456]` or `text-[13px]`. → [reference/tokens.md](reference/tokens.md)
2. **Tailwind's defaults are replaced, not extended.** The theme resets Tailwind's colour palette and type scale, so `bg-blue-500` and `text-3xl` do not exist and cannot creep back in. Colours are roles (`brand`, `ink`, `surface`, `line`, `danger`…), not hues. A tint the palette does not have is a role at an opacity (`bg-brand/10`), never a new key.
3. **The brand colour means something; it is not decoration.** It marks the primary action, the active or selected state, focus, links and hover. Headings, figures, icon boxes, badges and accent bars are neutral. → [reference/taste.md](reference/taste.md)
4. **Six text sizes, sentence case.** `text-xs` to `text-2xl`, nothing else. Hierarchy comes from weight and spacing before size. Uppercase exists in exactly one place: table header cells.
5. **One shared component per concept.** Every button is `<Button>`, every form control sits in a `<Field>`, every dropdown is `<Select>` (never a native `<select>`), every table is the `DataTable` shell with `<Pagination>`, every dialog is `<Modal>`. A screen never hand-rolls a surface, a control or an overlay. → [reference/components.md](reference/components.md)
6. **Spacing lives in components.** Padding, gaps, radii and hover behaviour are baked into the shared components, so screens rarely set them. A screen that writes `px-3 py-2 rounded-lg border` on a control is making a second version of a control.
7. **Dependencies point inward: screen → hook → service → API client.** Components never call `fetch` or `axios`. Server state goes through TanStack Query hooks, client state through small single-purpose stores, and shareable state (tab, filter, page, selection) through the URL. → [reference/architecture.md](reference/architecture.md)
8. **Small, single-purpose files.** About 200 lines per component at most, one responsibility per file, no prop drilling past two levels, no nested ternaries or business logic in JSX, named exports, explicit types at every boundary.
9. **Every state is designed.** Loading (a skeleton on first load, a spinner for secondary work), empty (an icon, a sentence that says why, an action), error (what happened and what to do), and a long list (paged, scrolling inside its card). → [reference/layout.md](reference/layout.md)
10. **Change what was asked.** A request to rearrange a screen is not a request to restyle its buttons. Keep existing components and styling unless the task is to change them, and say what else you would change instead of changing it.

## Reference files — load when needed

| File | Load when |
|---|---|
| [reference/architecture.md](reference/architecture.md) | Creating files or folders, adding data fetching, state, routing or API calls |
| [reference/tokens.md](reference/tokens.md) | Touching colour, type, radius, shadow, z-index or motion; setting up Tailwind |
| [reference/components.md](reference/components.md) | Using, adding or changing a shared component; building forms, tables, dialogs |
| [reference/layout.md](reference/layout.md) | Building a screen, a table, a dialog or anything that scrolls |
| [reference/taste.md](reference/taste.md) | Any visual or wording decision |
| [reference/brand-inputs.md](reference/brand-inputs.md) | The user gives a palette, a logo, screenshots or a font |
| [reference/checklist.md](reference/checklist.md) | Before you hand off any frontend change |

Starter files for a new project are in [templates/](templates/) (`templates/src/` mirrors a project's `src/`; `templates/DESIGN.md` is the brief). Two scripts check the rules mechanically:

```bash
node "${CLAUDE_SKILL_DIR}/scripts/audit.mjs" src                                 # rule violations, file:line
node "${CLAUDE_SKILL_DIR}/scripts/contrast.mjs" src/shared/theme/theme.css       # WCAG contrast of the palette
```

Both are plain Node (18+) with no dependencies. Run them from the frontend root. `${CLAUDE_SKILL_DIR}` is this skill's folder; in a tool that does not set it, use the folder this file is in.

## Handing off

Before you say a frontend change is done: go through [reference/checklist.md](reference/checklist.md), run the audit script on the files you changed, and run the project's lint (with zero warnings allowed) and build. Report what you ran and what it said. If something failed, say so with the output.
