# Roadmap

What Savile should learn next. Each item says what it adds and how it fits into
the skill. Tick items off here when they land, and move anything abandoned to
the bottom with one line on why.

## 1. UI/UX references

Today every rule in Savile comes from one project's experience. The rules are
stronger when each one cites where it comes from, and when the skill knows
which outside patterns to reach for.

### Sources worth using

They are grouped by what they are good for. **Licence matters:** content under
an open licence can be adapted into the skill. Everything else can only be
linked and summarised in our own words.

| Source | Good for | Use in Savile |
|---|---|---|
| GOV.UK Design System (design-system.service.gov.uk) | Research-backed patterns for forms, errors, questions, plain copy | Adapt (MIT code, OGL content) |
| US Web Design System (designsystem.digital.gov) | Same kind of patterns, plus accessibility notes per component | Adapt (public domain) |
| WAI-ARIA Authoring Practices Guide (w3.org/WAI/ARIA/apg) | Keyboard and screen-reader behaviour for every widget | Link, cite per component |
| WCAG 2.2 (w3.org/TR/WCAG22) | The accessibility bar: contrast, target size, focus | Link, already behind `contrast.mjs` |
| Nielsen Norman Group (nngroup.com) | Heuristics, usability research, tables, forms | Link and summarise |
| Baymard Institute (baymard.com) | Large studies of forms, search, filtering (partly paywalled) | Link and summarise |
| Laws of UX (lawsofux.com) | Short names for the principles (Hick, Fitts, Jakob) | Link |
| IBM Carbon (carbondesignsystem.com) | Data tables, dense enterprise screens | Adapt (Apache 2.0) |
| GitHub Primer (primer.style) | Developer-tool screens, content and copy guidance | Check licence, then adapt or link |
| Atlassian Design System (atlassian.design) | Work-management screens, writing guidelines | Link |
| Material 3 / Apple HIG | Platform conventions people already expect | Link only, never copy the look |
| Vercel Web Interface Guidelines (vercel.com/design/guidelines) | Detail checklist: focus, loading, forms, motion | Link, compare with `checklist.md` |
| Inclusive Components (inclusive-components.design) | Accessible builds of common components | Link |
| component.gallery and Open UI (open-ui.org) | What each component is called and how other systems build it | Link, use for naming |
| Practical Typography (practicaltypography.com) | Type size, line length, spacing | Link |
| Refactoring UI (book) | Visual hierarchy, spacing, colour (paid) | Recommend to the team, never copy |

### Todo

- [ ] Check every link above and the licence of each source before using it.
- [ ] Add `reference/sources.md`: the table above, kept current.
- [ ] Cite a source on each rule in `taste.md`, `components.md` and `layout.md`.
      A rule nobody can trace is a rule people argue with.
- [ ] Add `reference/patterns/`, one file per common screen problem. Each file
      gives the pattern, the source, and how to build it from Savile components:
  - [ ] Forms: labels, hints, error summary, the moment validation runs
  - [ ] Filtering and search on a table
  - [ ] Confirming destructive actions
  - [ ] Long multi-step tasks (wizard compared with one page)
  - [ ] Notifications and inline status
  - [ ] Dashboards: what goes in a stat tile, what does not
- [ ] Add an APG keyboard contract to each interactive component in
      `components.md` (Select, Modal, Popover, Tabs), and check the templates
      against it.
- [ ] Give `critique` mode a "compare with the pattern" step: name the
      matching pattern file and list where the screen departs from it.
- [ ] Never ship a screenshot or copied text from a source that is not openly
      licensed.

## 2. Telemetry: learn which parts of the UI people use

Goal: data, not opinion, on which screens, actions, filters and fields people
actually use. Then the team can remove what nobody needs and fix what people
struggle with.

### Why this fits Savile

Every button is `Button`, every table is `DataTable`, every field is `Field`.
So the instrumentation goes in once, inside the shared components, and every
screen gets it free. That is the same rule as the rest of the skill: one
component per concept.

### Design decisions to make first

- [ ] **What UAT can tell you, and what it cannot.** In UAT, testers follow test
      scripts, so the usage counts show test coverage, not usefulness. UAT data
      is good for: screens nobody tested, the fields where validation fails
      most, slow screens, and errors people saw. Whether a feature is *useful*
      can only be measured with real users: a PROD pilot or PROD itself, once
      the client approves it.
- [ ] **Privacy.** No names, emails or typed values in any event. Send a field's
      name and the error code, never what the user typed. Use a random session
      id instead of a user id, or a role at most. The client's data-protection
      owner must approve it before PROD. Tell users that telemetry is on.
- [ ] **Where the data goes.** Recommendation: the app's own backend
      (`POST /api/telemetry`, batched, sent with `navigator.sendBeacon`), stored
      in its own table with a retention limit. It needs no new vendor and no new
      network path, and the data stays inside the client's environment. Use a
      self-hosted tool (Matomo, PostHog) only if funnels and heatmaps prove
      necessary. No session replay: it records what people type.

### Todo: the skill

- [ ] `templates/src/shared/telemetry/`:
  - [ ] `track.ts`: `track(event)` with a typed event union, a queue, batching,
        and a sink that can be swapped (console in dev, beacon in UAT/PROD,
        nothing when switched off).
  - [ ] `events.ts`: the event vocabulary. Every event name is listed here, so
        the names do not drift.
  - [ ] `useScreenView.ts`: one `screen_viewed` event per route, with time on
        screen.
  - [ ] `webVitals.ts`: LCP, INP and CLS per screen (the `web-vitals` package).
- [ ] Instrument the shared components through an optional `trackId` prop:
  - [ ] `Button` / icon buttons → `action_used`
  - [ ] `DataTable` → `table_sorted`, `table_paged`, `column_hidden`
  - [ ] Filters and search → `filter_applied` (which filter, never the value)
  - [ ] `Field` → `field_error_shown` (field name and rule code)
  - [ ] `Modal` → `modal_opened`, and `modal_closed` with how it closed
        (saved / cancelled / Esc)
  - [ ] `Tabs` → `tab_selected`
  - [ ] `api/client.ts` → `error_shown` (status and code, no response body)
- [ ] A new audit rule: a `Button` or a filter with no `trackId`, as a warning.
- [ ] A new mode, **`/savile insights`**. It reads an export of the events
      (CSV or JSON) and writes a report:
  - [ ] Screens and actions nobody used: candidates to remove or hide
  - [ ] Filters and columns nobody used: candidates to cut
  - [ ] Fields with the highest error rate: candidates for better hints or a
        different control
  - [ ] Modals that people mostly cancel: unclear wording or a wrong default
  - [ ] Slowest screens by INP / LCP
  - [ ] Each finding with its count, the period it covers, and whether the data
        came from UAT or PROD
- [ ] `reference/telemetry.md`: the event vocabulary, the privacy rules, and how
      to read the report without over-reading it (few events ≠ useless; check
      who the users were).
- [ ] A "Telemetry" section in `DESIGN.md`: whether it is on, which sink, and
      who approved it.

### Todo: the first real use (outside this repo)

This work belongs in the application's own repos, not in Savile.

- [ ] Backend: telemetry endpoint, table, retention sweep, and the migration
      pair for each environment.
- [ ] Frontend: adopt `shared/telemetry/`, switched on in UAT only.
- [ ] After one UAT cycle, run `/savile insights` on the export and review the
      result with the team.

## 3. Other expansions

Smaller, in rough order of value.

- [ ] **Release tags** (`v0.1.0`), so teams and CI can pin a version.
- [ ] **LICENSE** file (MIT, unless the team decides otherwise).
- [ ] **Plugin icon**: 512 px `.claude-plugin/icon.png`.
- [ ] **Evals** for the skill (`claude plugin eval`): fixed prompts (a palette,
      a screenshot, "build a list screen") and checks that the output passes
      `audit.mjs`, tsc and oxlint.
- [ ] **Accessibility in CI**: axe-core against the style-guide screen.
- [ ] **Visual regression**: screenshot the style guide per theme, compare on
      each change.
- [ ] **Dark theme** as a second set of role values in `theme.css`, checked by
      `contrast.mjs`.
- [ ] **i18n rules**: text expansion (Greek and German run 30% longer), no
      text in images, dates and numbers through `Intl`.
- [ ] **Charts**: one chart component, colours from the roles, rules for when a
      table is better than a chart.
- [ ] **Responsive rules**: what a fit screen does on a narrow window.
- [ ] **`npx` installer** (`npx git+https://github.com/KonstantinidouCh/savile.git install`)
      for people who do not use the plugin marketplace.
