# Savile

A Claude Code skill that builds React frontends the way we build them: **every visual value in one theme file, one shared component per concept, a clean data layer, and a UI that does not look AI-generated.**

Give it a palette, a logo or a few screenshots of an app you like, and it sets up (or re-skins) a React + TypeScript + Tailwind app whose every screen is assembled from the same parts. Change the theme file later and the whole app follows.

Why "Savile": after Savile Row, the London street where suits are cut to measure. Each app is made to fit its brand, from one pattern, with every seam in the same place.

## What you get

- **A theme file that owns every token.** Colours are roles (`brand`, `ink`, `surface`, `danger`…), not hues. Tailwind's own palette and type scale are switched off, so `bg-blue-500` and `text-3xl` simply do not exist.
- **A shared component kit**: `Button`, `Field` + `TextInput` / `Select` / `Checkbox`, `Modal`, `Popover`, the `DataTable` shell with `Pagination`, `StatusBadge`, `Tabs`, `ListGroup`, `EmptyState` / `ErrorState`, skeletons, toasts. Accessible, keyboard-friendly, no UI library.
- **An architecture**: feature folders, screen → hook → service → API client, TanStack Query for server state, view state in the URL.
- **Taste rules** written down: where the brand colour may appear, six text sizes, sentence case, one card style, and a table of the "AI tells" to never ship.
- **A style-guide screen** that renders every token and component, so a brand change can be checked in one look.
- **Two checkers** (plain Node, no dependencies): `audit.mjs` finds rule violations at `file:line`; `contrast.mjs` checks the palette against WCAG.

## Install

### As a Claude Code plugin (recommended)

In Claude Code:

```text
/plugin marketplace add https://<gitlab-host>/<group>/savile.git
/plugin install savile@savile
```

or from a terminal:

```bash
claude plugin marketplace add https://<gitlab-host>/<group>/savile.git
claude plugin install savile@savile
```

Use the full `https://` URL (or `git@<gitlab-host>:<group>/savile.git`); a bare host path is read as a GitHub shorthand. A private repo needs your git credentials to work without a prompt. Update later with `claude plugin marketplace update savile`.

To make it available to everyone who clones a project, install it with `--scope project`.

### By copying the folder

Copy `skills/savile/` to `~/.claude/skills/` (all your projects) or to a project's `.claude/skills/` (that project only). No plugin system, no updates; pull and copy again to update.

### Other agents

The skill is a plain `SKILL.md` with Markdown references, templates and Node scripts. Tools that read Agent Skills (Codex, Cursor and others) can use the same folder: copy `skills/savile/` into that tool's skills directory.

## Use

The skill applies itself whenever Claude works on a React UI. You can also call a mode directly:

| Command | What it does |
|---|---|
| `/savile init` | New project: scaffold the theme, the kit, the folders and a `DESIGN.md`. Existing project: audit it and propose a phased migration; nothing changes until you approve. |
| `/savile brand <inputs>` | Derive the look from a palette, a logo or screenshots. Changes only `DESIGN.md` and the theme. |
| `/savile audit [path]` | Report every rule violation with `file:line` and a fix plan. Changes nothing. |
| `/savile screen <name>` | Build a screen from the kit, with its data layer and every state. |
| `/savile component <name>` | Add or extend a shared component without creating a second version of one. |
| `/savile critique [screen or screenshots]` | Visual and UX review against the taste rules. |

(When installed as a plugin, the fully qualified name is `/savile:savile`.)

Examples:

```text
/savile init  An internal tool for approving purchase requests. Palette: #E30613 (primary), #1D1D1B, #F4F4F4.
/savile brand  Use our logo (./brand/logo.svg) and make it feel like these: ./refs/app-1.png ./refs/app-2.png
/savile audit src/features/reports
/savile screen  Invoices: a paged list with status filter, opening a detail page
```

Each project gets a `DESIGN.md` at its root: the palette with a reason for each value, type, shape, density, voice, the component inventory and a decision log. That file is what makes the next screen consistent with the last one.

## Run the checkers yourself

From a frontend root:

```bash
node <path-to-skill>/scripts/audit.mjs src                 # all findings
node <path-to-skill>/scripts/audit.mjs src --summary       # counts per rule
node <path-to-skill>/scripts/audit.mjs src --json          # for tooling
node <path-to-skill>/scripts/contrast.mjs src/shared/theme/theme.css
```

`audit.mjs` exits 1 on errors, so it can run in CI or a pre-commit hook. A line can opt out with a reason: `// savile-ignore hex-color: partner logo colour, required by contract`.

## What is in the repo

```
.claude-plugin/            plugin + marketplace manifests (the repo is its own marketplace)
skills/savile/
├── SKILL.md               the rules and the command router (read first)
├── reference/
│   ├── taste.md           how not to look AI-generated, and the tells to avoid
│   ├── tokens.md          the theme: roles, type scale, radii, z-index, contrast
│   ├── architecture.md    folders, layering, state, no-spaghetti rules
│   ├── components.md      the kit and how to use and extend it
│   ├── layout.md          screens, scrolling, tables, dialogs, URL state
│   ├── brand-inputs.md    palette / logo / screenshots → decisions
│   ├── checklist.md       definition of done
│   └── commands/          one file per command
├── templates/
│   ├── DESIGN.md          the per-project brief
│   ├── src/               starter files, mirroring a project's src/
│   └── examples/          a complete example feature (types, service, hooks, fit screen)
└── scripts/               audit.mjs, contrast.mjs
```

The starter files are verified against a fresh `npm create vite@latest -- --template react-ts` (React 19, Vite 8, TypeScript 7 with `strict`, Tailwind 4): typecheck, lint with warnings denied, and build all pass, and the audit reports nothing.

## Contributing

This is shared knowledge, so changes go through a merge request like code.

- **Every rule carries its reason.** A rule without a "why" gets broken by the first person who does not see the point. If the reason is a bug you hit, say what the bug was.
- **Keep `SKILL.md` short.** It holds the ten rules and the routing; detail goes in a reference file that is loaded only when needed.
- **Change a component template → check it builds.** Scaffold a Vite app, copy `templates/src/` in, run typecheck, lint and build, and run `audit.mjs` on it (zero findings).
- **New audit rule → test it on a real codebase** and look at the findings for false positives before merging.
- **Nothing client-specific.** No client names, brand colours or fonts in the skill; those belong in a project's `DESIGN.md`.
- Bump `version` in `.claude-plugin/plugin.json` when you release, so installed copies pick up the change.

## Credits

The plugin shape and the idea of a design skill with commands come from [Impeccable](https://github.com/pbakaus/impeccable). The rules come from building and restyling a production React application, including the mistakes recorded in the reference files.
