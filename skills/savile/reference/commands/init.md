# init — set up a project, or retrofit one

Goal: the project ends up with a `DESIGN.md`, a theme file that defines every token, the shared component kit, the folder structure, and an app that builds. For an existing project, the goal is a **plan** first, not a rewrite.

## 1. Look before asking

Read, without changing anything:

- `package.json`: React version, Tailwind version (v3 or v4), router, data library, UI libraries, lint and build scripts.
- The folder layout under `src/`.
- Any existing `DESIGN.md`, `CLAUDE.md`, `AGENTS.md`, theme or `tailwind.config.*`.
- For an existing app: run `node "${CLAUDE_SKILL_DIR}/scripts/audit.mjs" src --summary` to see how far it is from the rules.

Decide which case this is:

| Case | Signs | Go to |
|---|---|---|
| **Empty folder** | No `package.json` | Step 3A |
| **Fresh Vite app** | Vite template, almost no code | Step 3A, reusing the folder |
| **Existing app** | Real screens and components | Step 3B |

## 2. Gather brand inputs, briefly

If the user's message already includes a palette, logo, screenshots or a font, use them. Otherwise ask **once**, in a single message, at most three questions, each with a default:

1. What is the product and who uses it all day? (Default: an internal business tool used on laptops.)
2. Do you have brand colours, a logo, or screenshots of an app whose look you like? (Default: a quiet neutral theme you can rebrand later with `brand`.)
3. Anything that must stay as it is? (Default for an existing app: nothing is restyled until you approve the plan.)

Do not interview. If the user answers only some, assume the defaults for the rest and say which you assumed. Then follow [../brand-inputs.md](../brand-inputs.md) to turn the inputs into decisions.

## 3A. New project

1. Scaffold, if there is no app yet:

   ```bash
   npm create vite@latest <name> -- --template react-ts --no-interactive
   cd <name>
   npm install
   npm install react-router-dom @tanstack/react-query
   npm install -D tailwindcss @tailwindcss/vite
   ```

   Add `zustand` only when the first piece of shared client state appears, and an HTTP library only if the project prefers it to the `fetch` client in the template.
2. Add the Tailwind plugin to `vite.config.ts` (`import tailwindcss from "@tailwindcss/vite"`, `plugins: [react(), tailwindcss()]`).
3. Copy the starter files from [../../templates/src/](../../templates/src/) into `src/`, keeping their paths. Delete Vite's `App.css`, the demo `App.tsx` and its assets; replace `src/index.css` and `src/main.tsx` with the template versions.
4. Copy [../../templates/DESIGN.md](../../templates/DESIGN.md) to the project root and fill in every section from step 2. Mark anything assumed as assumed.
5. Write the brand decisions into `src/shared/theme/theme.css` (values only; keep every role).
6. Optional, if the user wants a worked example: copy [../../templates/examples/feature-projects/](../../templates/examples/feature-projects/) into `src/features/projects/` and add its route. Otherwise leave the style guide as the only screen.
7. Make the checks strict:
   - Lint fails on warnings. Vite's template currently ships **oxlint** (`"lint": "oxlint --deny-warnings"`); with ESLint it is `"lint": "eslint . --max-warnings 0"`.
   - `tsconfig.app.json` has `"strict": true` (add it if missing). The template's `erasableSyntaxOnly` stays on; the starter files are written for it (no enums, no constructor parameter properties).
8. Add a short section to the project's `CLAUDE.md` (create it if missing):

   ```markdown
   ## Frontend
   The frontend follows DESIGN.md and the savile skill: every token in
   src/shared/theme/theme.css, every screen built from src/shared/components/.
   Read DESIGN.md before any UI change.
   ```
9. Run `node "${CLAUDE_SKILL_DIR}/scripts/contrast.mjs" src/shared/theme/theme.css`, `node "${CLAUDE_SKILL_DIR}/scripts/audit.mjs" src`, `npm run lint`, `npm run build`. Fix what fails.
10. Start the dev server and open `/style-guide`. Take a screenshot (a browser tool, or headless Chrome/Edge as in [critique.md](critique.md#get-something-to-look-at)) and look at it against [../taste.md](../taste.md).

## 3B. Existing project

**Do not restyle or move anything yet.** Produce a migration plan the user approves, then do it one phase at a time, each phase a working, buildable change the user can commit on its own.

1. Write `DESIGN.md` describing the target, and note where the current app differs.
2. Summarise the audit: counts per rule and the worst files.
3. Propose phases. The usual order, because each one makes the next one cheap:

   | Phase | Change | Why first |
   |---|---|---|
   | 1 | Add the theme (`theme.css`, `components.css`, `tokens.ts`) **alongside** the current styles; map the current colours to roles | Nothing visible changes yet; every later phase has tokens to use |
   | 2 | Replace hex values and default-palette classes with role classes, file by file | The app re-skins from one file from now on |
   | 3 | Introduce the shared kit (`Button`, `Field`, `Select`, `Modal`, `DataTable`, `Pagination`…), one component at a time, replacing the hand-rolled copies | Each replacement removes a family of inconsistencies |
   | 4 | Layout: `Screen` kinds, tables that scroll inside and page, portaled modals | Fixes the scrolling bugs at their cause |
   | 5 | Structure: move data fetching into hooks and services, split oversized components, move view state into the URL | Safe once the UI is stable |
   | 6 | Taste pass: brand colour only on its job list, sentence case, empty and error states | The finish |

   Tailwind v3 projects keep v3 for the migration; see [../tokens.md](../tokens.md#tailwind-v3-projects). Upgrading Tailwind is a separate phase, never bundled.
4. Stop and wait for the user to approve the plan or change it.
5. For each approved phase: make the change, run audit, lint and build, then explain what changed and give a commit title in the repo's own style. Let the user commit. Wait for them before starting the next phase.

## 4. Report

End with: what was created or planned, the brand decisions and which were assumed, the commands run and their results, and the next step (usually `brand` with real inputs, or the first phase of the plan).
