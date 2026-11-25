# Savile

**A Claude Code skill for React frontends that are structured properly and do not look AI-generated.**

Give it a palette, a logo or a few screenshots of an app you like. It sets up a React + TypeScript + Tailwind app where every colour, size and corner comes from **one theme file**, and every screen is built from **one shared set of components**. Change the theme later and the whole app follows; nobody touches a screen.

![A list screen built with Savile: page header, tabs, search, a paged table with status badges](docs/images/projects-default.png)

*Why "Savile": after Savile Row, the London street where suits are cut to measure. Each app is made to fit its brand, from one pattern, with every seam in the same place.*

---

- [Install](#install)
- [Start a new app](#start-a-new-app)
- [Make it yours: palette, logo, screenshots](#make-it-yours-palette-logo-screenshots)
- [Build screens and components](#build-screens-and-components)
- [Bring an existing app in line](#bring-an-existing-app-in-line)
- [Review a screen](#review-a-screen)
- [Day to day](#day-to-day)
- [The checkers, and running them in CI](#the-checkers-and-running-them-in-ci)
- [FAQ](#faq)
- [What is in this repo](#what-is-in-this-repo) · [Contributing](#contributing)

---

## Install

You need [Claude Code](https://code.claude.com) and Node 18 or newer.

**As a plugin (recommended).** This repo is its own plugin marketplace, so it installs in two commands. In Claude Code:

```text
/plugin marketplace add KonstantinidouCh/savile
/plugin install savile@savile
```

Or from a terminal:

```bash
claude plugin marketplace add KonstantinidouCh/savile
claude plugin install savile@savile
```

- `KonstantinidouCh/savile` is the GitHub shorthand for `https://github.com/KonstantinidouCh/savile`; the full URL works too.
- Add `--scope project` to the install to record it in a project's `.claude/settings.json`, so the whole team gets it for that project.
- Update with `claude plugin marketplace update savile`.

**By copying the folder.** Clone the repo and copy `skills/savile/` into `~/.claude/skills/` (all your projects) or a project's `.claude/skills/` (that project only). To update, pull and copy again.

```bash
git clone https://github.com/KonstantinidouCh/savile.git
cp -r savile/skills/savile ~/.claude/skills/
```

**Check it worked:** type `/savile` in Claude Code. You should see it in the command list.

## Start a new app

In an empty folder, tell Savile what you are building and give it whatever brand you have:

```text
/savile init  An internal tool for approving purchase requests, used all day on laptops.
              Brand colour #0F6E5B. No logo yet.
```

Savile asks at most three short questions (and proposes a default for each), then:

1. Scaffolds a Vite + React + TypeScript app and installs Tailwind 4, React Router and TanStack Query.
2. Copies in the starter files: the theme, the shared components, the app shell and a style guide.
3. Writes a **`DESIGN.md`** at the root: your palette with a reason for every value, type, shape, density, voice, the component inventory and a decision log.
4. Checks the palette's contrast, runs the rule checker, lint and build, and opens `/style-guide`.

You get this structure:

```
src/
├── api/client.ts            the one HTTP client
├── app/                     App, AppShell (sidebar + content), Screen, navigation
├── features/
│   └── style-guide/         every token and component on one page
└── shared/
    ├── components/          Button, Field, TextInput, Select, Checkbox, Modal, Popover,
    │                        DataTable, Pagination, StatusBadge, Tabs, ListGroup,
    │                        EmptyState, Spinner/Skeleton, Toast, PageHeader, Card…
    ├── hooks/               useUrlState, useClientPagination, useAnchoredPosition
    ├── theme/               theme.css (every value) · components.css · tokens.ts
    └── utils/               pagination, statusAppearance, cx
```

The style guide is the first thing to look at. It shows every colour role with what it is for:

![The style guide's colour roles: each role with a swatch and its purpose](docs/images/colour-roles.png)

and every component in every state:

![Buttons and a form: primary, secondary, ghost, danger, loading, disabled; inputs with hint, error and read-only states; selects; a checkbox](docs/images/components-default.png)

Run it yourself with `npm run dev` and open `http://localhost:5173/style-guide`.

## Make it yours: palette, logo, screenshots

`/savile brand` changes how the app looks by editing **only** `DESIGN.md` and the theme file. No screen and no component changes. That is the whole point of keeping every value in one place.

```text
/savile brand  Palette: #A8431B primary, warm neutrals. Square-ish corners, we are a law firm.

/savile brand  Use our logo ./brand/logo.svg.

/savile brand  Our colours are #1F3A68 and #14181F. Make it feel like these:
               ./refs/banking-app-1.png ./refs/banking-app-2.png
```

What each input gives it:

| You give | Savile takes |
|---|---|
| **A palette** | The brand colour, plus neutrals and status colours if you have them. It fills the rest and checks contrast. |
| **A logo** | The brand colour and the shape language: sharp or soft, heavy or light. That sets the corner radii and leans the font choice. |
| **Screenshots of an app you like** | The *system*: page vs. card colours, corner radii, button shape, how a selected tab looks, density, icon style. Never the other app's logo, name or illustrations. |
| **A font** | The font family, loaded once in the theme, with sizes nudged if it runs large or small. |

Palette plus screenshots is the most useful combination: your colours, the other app's feel.

Here is the same screen, same code, with three different `theme.css` files:

| Soft green (the default) | Terracotta, sharp corners | Navy, white cards on grey |
|---|---|---|
| ![Default theme](docs/images/projects-default.png) | ![Terracotta theme](docs/images/projects-terracotta.png) | ![Navy theme](docs/images/projects-navy.png) |
| ![Default components](docs/images/components-default.png) | ![Terracotta components](docs/images/components-terracotta.png) | ![Navy components](docs/images/components-navy.png) |

What changed between them is only values like these:

```css
/* src/shared/theme/theme.css — terracotta */
--color-brand: #a8431b;
--color-surface: #f3efe8;
--color-danger: #a3123a;      /* moved to crimson, so "Delete" does not look like the brand button */
--radius-card: 0.5rem;        /* sharp: 4 / 6 / 8 px instead of 12 / 16 / 24 */
--radius-button: 0.375rem;    /* square-ish buttons instead of pills */
```

Note the danger colour. With an orange-red brand, the default red "Delete" button looked like the primary button. The brand rules tell Savile to move danger away from a red brand, and `DESIGN.md` records why. Every value gets a reason like that.

After a brand change, Savile shows you the style guide and the three or four decisions most worth questioning ("I made buttons pills like the reference; your logo is sharp, so square buttons would also fit"). One round of feedback on the style guide is cheaper than restyling ten screens.

## Build screens and components

```text
/savile screen  Invoices: a paged list with a status filter and search; a row opens the invoice.
```

Savile decides whether it is a **page** (grows and scrolls, like a form or a dashboard) or a **fit screen** (fills the window, the table scrolls inside, like a list or a queue). It writes the data layer (`types.ts`, `invoicesApi.ts`, `useInvoices.ts`) and builds the screen only from shared components. It puts the tab, search and page in the URL, so Back and shared links return to the same view.

Every screen gets all four states, not just the happy one:

![Empty state with an action, error state with retry, and loading skeleton](docs/images/states.png)

A search with no results gets its own empty state, one that offers to clear the search:

![The projects screen with a search that matches nothing: "No matching projects", "Try a different search", and a Clear search button](docs/images/projects-no-results.png)

```text
/savile component  A date range picker for report filters.
```

Before writing anything, Savile looks for an existing component that does nearly the same thing and extends it instead. A new component gets a header comment saying what it is for, goes into the style guide and into `DESIGN.md`. Then it replaces any hand-made copies it finds, so the app never ends up with two of the same thing.

## Bring an existing app in line

Start with an audit. It changes nothing:

```text
/savile audit
```

Savile runs the rule checker, then reads the worst files for what a script cannot see (duplicate components, prop drilling, missing states). It reports every finding at `file:line` with the fix. On a typical AI-written screen, the checker alone finds this:

```text
savile audit — 1 files, 8 error(s), 6 warning(s)

error   hex-color (2)  Colour value outside the theme → use a role class (bg-surface, text-ink-soft) or color.* from tokens.ts
  src/features/orders/OrdersScreen.tsx:17  <button className="px-4 py-2 rounded-lg bg-[#7c3aed] text-white">Let's go!</button>
  src/features/orders/OrdersScreen.tsx:19  {orders.map((o) => <tr key={o.id}><td style={{ color: "#16a34a" }}>{o.status}</td></tr>)}

error   default-palette (1)  Tailwind default palette class → a role class (the theme removes these on purpose)
  src/features/orders/OrdersScreen.tsx:11  <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">

error   native-select (1)  Native <select> → <Select> from shared/components
  src/features/orders/OrdersScreen.tsx:14  <select className="border rounded px-2 py-1">

error   network-in-ui (1)  Network call outside the API layer → a service in features/<x>/<x>Api.ts called through a TanStack Query hook
  src/features/orders/OrdersScreen.tsx:6  fetch("/api/orders").then((r) => r.json()).then(setOrders);

warning gradient (1)  Gradient → a flat fill; gradients are the most common AI-generated tell
  src/features/orders/OrdersScreen.tsx:11  <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">

warning emoji (1)  Emoji in UI code → words, and a line icon if one helps
  src/features/orders/OrdersScreen.tsx:12  Orders ✨

… and arbitrary-color, arbitrary-size, type-scale, raw-table, raw-control, any-type, exclamation
```

Then `/savile init` in that project proposes a migration in phases. Each phase is one change that builds and works on its own, so you can commit it, ship it, and stop at any point:

| Phase | What changes |
|---|---|
| 1 | Add the theme next to the existing styles. Nothing visible changes. |
| 2 | Replace hex values and default Tailwind colours with roles. From now on the app re-skins from one file. |
| 3 | Bring in the shared components one at a time, replacing the hand-made copies. |
| 4 | Fix layout: screens that fit the window, tables that scroll inside and page, dialogs that render above everything. |
| 5 | Fix structure: fetching into hooks and services, big components split, view state in the URL. |
| 6 | Taste pass: brand colour only where it means something, sentence case, empty and error states. |

Nothing is restyled until you approve the plan. Savile does one phase, explains it, gives you a commit title, and waits.

## Review a screen

```text
/savile critique  ./screenshots/dashboard.png
/savile critique  the invoices screen
```

Savile checks the screen against the project's `DESIGN.md` and its taste rules, in a fixed order:

1. Is the main action obvious?
2. Where does the brand colour appear, and does each use mean something?
3. Does it match the other screens?
4. Are any of the AI tells present?
5. Are the loading, empty and error states designed?
6. Is the wording plain?
7. Is it accessible?

It separates real problems from matters of taste, and it does not change anything.

If you ask for a review of a running screen and no browser tool is available, Savile takes the screenshot itself with headless Chrome or Edge (the command is in `reference/commands/critique.md`).

## Day to day

You do not have to type a command. Savile applies itself whenever Claude works on React UI in a project. Before writing UI code it reads `DESIGN.md` and the list of shared components, and before any visual decision it reads the taste rules.

The ten rules it enforces (the reasons are in [`skills/savile/SKILL.md`](skills/savile/SKILL.md) and the reference files):

1. One theme file defines every colour, size, radius and shadow. No hex values anywhere else.
2. Tailwind's own colours and sizes are switched off. Colours are roles, and a tint is a role at an opacity.
3. The brand colour means something (primary action, selected, focus, links, hover). It is never decoration.
4. Six text sizes, sentence case. Uppercase only in table headers.
5. One shared component per concept: every button is `Button`, every control sits in a `Field`, every dropdown is `Select`, every table is the `DataTable` shell with paging, every dialog is `Modal`.
6. Spacing lives in the components, not in the screens.
7. Screen → hook → service → API client. Components never fetch, and view state lives in the URL.
8. Small files with one job each. No deep prop drilling and no logic in JSX.
9. Every state is designed: loading, empty, error, and the long list.
10. Change only what was asked. Rearranging a screen is not restyling it.

## The checkers, and running them in CI

Two dependency-free Node scripts ship with the skill:

```bash
node <skill>/scripts/audit.mjs src               # every finding, file:line
node <skill>/scripts/audit.mjs src --summary     # counts per rule
node <skill>/scripts/audit.mjs src --json        # for tooling
node <skill>/scripts/contrast.mjs src/shared/theme/theme.css   # WCAG check of the palette
```

`<skill>` is `skills/savile` in a clone of this repo. When installed as a plugin, the files are under `~/.claude/plugins/`.

`audit.mjs` exits with code 1 when it finds an error, so it can block a merge. The repo is public, so CI can clone it without a token.

GitLab CI (`.gitlab-ci.yml`):

```yaml
ui-rules:
  image: node:22-alpine
  stage: test
  before_script:
    - apk add --no-cache git
    - git clone --depth 1 https://github.com/KonstantinidouCh/savile.git /tmp/savile
  script:
    - node /tmp/savile/skills/savile/scripts/audit.mjs src
    - node /tmp/savile/skills/savile/scripts/contrast.mjs src/shared/theme/theme.css
```

GitHub Actions (`.github/workflows/ui-rules.yml`):

```yaml
name: UI rules
on: [pull_request]
jobs:
  ui-rules:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/checkout@v4
        with:
          repository: KonstantinidouCh/savile
          path: .savile
      - run: node .savile/skills/savile/scripts/audit.mjs src
      - run: node .savile/skills/savile/scripts/contrast.mjs src/shared/theme/theme.css
```

Both always use the latest rules on `main`. Once releases are tagged, pin one with `--branch v0.1.0` (GitLab) or `ref: v0.1.0` (Actions) so a new rule cannot fail your pipeline unannounced.

When a rule genuinely does not apply to one line, opt out *with a reason*. An opt-out without a reason is itself reported:

```tsx
// savile-ignore hex-color: the partner's logo colour, fixed by contract
<PartnerMark color="#0055A4" />
```

## FAQ

**My project is on Tailwind 3.** Savile keeps it on 3 during a migration. The same rules work there with a TypeScript palette file feeding `tailwind.config.js` (see `reference/tokens.md`). Upgrading Tailwind is its own phase, never mixed into another one.

**Can we use MUI / Radix / shadcn?** Not alongside the kit. A second component system is exactly how one app ends up with three kinds of dropdown. A headless library for one hard problem (a rich-text editor, a virtualised grid) is fine. Record the decision in `DESIGN.md`, and style it from the theme like everything else.

**I disagree with a rule for my project.** Write the exception and its reason in the `Exceptions` section of the project's `DESIGN.md`; Savile respects it. If you think the rule is wrong for everyone, open a merge request here.

**We don't use Claude Code.** The skill is plain Markdown, templates and Node scripts. Tools that read Agent Skills (Codex, Cursor and others) can use the `skills/savile/` folder as it is. The checkers run anywhere Node runs.

**Dark mode?** The roles are built for it (`page`, `surface`, `raised`, the `-inverse` colours), but a second set of values is not included yet.

## What is in this repo

```
.claude-plugin/            plugin + marketplace manifests (the repo is its own marketplace)
docs/images/               the screenshots in this README
skills/savile/
├── SKILL.md               the ten rules and the command router: read this first
├── reference/
│   ├── taste.md           how not to look AI-generated, and the tells to avoid
│   ├── tokens.md          the theme: roles, type scale, radii, z-index, contrast
│   ├── architecture.md    folders, layering, state, no-spaghetti rules
│   ├── components.md      the kit, and how to use and extend it
│   ├── layout.md          screens, scrolling, tables, dialogs, URL state
│   ├── brand-inputs.md    palette / logo / screenshots → decisions
│   ├── checklist.md       definition of done
│   └── commands/          init, brand, audit, screen, component, critique
├── templates/
│   ├── DESIGN.md          the per-project design brief
│   ├── src/               starter files, mirroring a project's src/
│   └── examples/          a complete example feature: types, service, hooks, a fit screen
└── scripts/               audit.mjs, contrast.mjs
```

The starter files are tested against a fresh `npm create vite@latest -- --template react-ts` (React 19, Vite 8, TypeScript 7 in strict mode, Tailwind 4). Typecheck, lint with warnings as errors, and build all pass, and the audit reports nothing. The screenshots above are of that app; the project names and people in them are made up.

## Contributing

This is shared team knowledge, so changes go through a merge request like code.

- **Every rule carries its reason.** A rule without a "why" gets broken by the first person who does not see the point. If the reason is a bug you hit, describe the bug.
- **Keep `SKILL.md` short.** It holds the ten rules and the routing. Detail goes in a reference file, loaded only when needed.
- **Changed a template? Check it builds.** Scaffold a Vite app, copy `templates/src/` in, run typecheck, lint and build, and run `audit.mjs` on it: zero findings.
- **New audit rule? Try it on a real codebase** and check the findings for false positives before merging.
- **Nothing client-specific.** No client names, colours or fonts in the skill. Those belong in a project's `DESIGN.md`.
- **Screenshots:** if a change alters how components look, retake the images in `docs/images/` from the style guide and the example screen.
- Bump `version` in `.claude-plugin/plugin.json` when you release, so installed copies update.

## Credits

The plugin shape and the idea of a design skill with commands come from [Impeccable](https://github.com/pbakaus/impeccable). The rules come from building and restyling a production React application, including the mistakes recorded in the reference files.
