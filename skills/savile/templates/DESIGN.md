# DESIGN.md — <product name>

The design decisions for this frontend and the reason for each. Read this before any UI change. The values themselves live in `src/shared/theme/theme.css`; this file says why they are what they are. When a decision changes, change it here first, then in the theme, and add a line to the decision log.

Built with the savile skill. Rules that apply to every project are in the skill; this file holds only what is specific to this one.

## Product

- **What it is:** <one sentence>
- **Who uses it:** <roles, how often, on what devices>
- **Register:** <internal tool used all day / occasional self-service / consumer-facing>. This sets the density and the amount of personality.
- **Primary job:** <the one thing most users come to do>

## Brand inputs

| Input | What was given | Notes |
|---|---|---|
| Palette | <hex values, or "none"> | |
| Logo | <file, or "none"> | |
| Reference app | <name / screenshots, or "none"> | What we took: <system>. What we did not take: <brand, gradients…> |
| Font | <name / files, or "system stack"> | |

Anything marked *(assumed)* below was not given and should be confirmed.

## Palette

| Role | Value | Why |
|---|---|---|
| brand | `#0f6e5b` | |
| on-brand | `#ffffff` | Passes 4.5:1 on brand |
| ink | `#161616` | |
| ink-soft | `#5b5f62` | |
| muted | `#8f9396` | |
| line | `#dcdcda` | |
| page | `#ffffff` | |
| surface | `#f2f2f0` | |
| raised | `#ffffff` | |
| danger / -inverse | `#c4291c` / `#ff6a5c` | |
| warning / -inverse | `#9a4b00` / `#ffa04d` | |
| success / -inverse | `#1a7445` / `#3fcf86` | |

**Brand colour job list for this product:** primary action, active / selected / current, focus, links, hover text, in-progress status. <add or remove, with a reason>

**Contrast:** <paste the result of scripts/contrast.mjs, or "all pass">

## Type

- **Family:** <font>, because <reason>. Mono: <font>.
- **Scale:** the six standard sizes <unchanged / adjusted by −1px because the font runs large>.
- **Case:** sentence case; uppercase only in table headers.

## Shape

| Token | Value | Why |
|---|---|---|
| radius-control | 12px | |
| radius-panel | 16px | |
| radius-card | 24px | |
| radius-button | pill | |

- **Cards:** <flat surface on page / white cards on a grey page / bordered>, because <reason>.
- **Buttons:** <pill / rounded / square>; secondary is <outlined / tinted>.
- **Active state:** <filled pill / underline / bar> for nav and tabs.
- **Hover:** <text turns brand on the existing backdrop / other>.

## Density

<Compact (default for tools used all day) / comfortable>. Card padding `p-4`, gaps `gap-3`, table cells `py-2.5 px-4`, page gutter `px-5 pt-5`. <changes, with reason>

## Icons

<Line icons, 1.8px stroke, ink, 20–24px / library name>. Used on nav items, list rows and long-label buttons; not on headings.

## Voice

- Address the user as <you / no address>.
- Domain words: <the users' terms, one per concept — "request", not also "ticket" and "case">.
- Buttons: verb + object, sentence case. No exclamation marks, no emoji, no marketing words.

## Screens

| Screen | Kind | Notes |
|---|---|---|
| Style guide | page | `/style-guide` |

## Component inventory

The shared components in `src/shared/components/`. Add a row when adding one; never build a second version of a row that exists.

| Component | Use for |
|---|---|
| Button / IconButton | Every button |
| Card | Every grouped surface |
| PageHeader | Title row of a screen |
| Tabs | Views of the same data |
| Field + TextInput / TextArea / Select / Checkbox | Every form control |
| Modal | Every dialog |
| Popover | Anchored small panels |
| TableCard / TableScroll / Th / Td / Tr + Pagination | Every table |
| StatusBadge | Every status |
| ListGroup / ListRow | Settings-like lists |
| EmptyState / ErrorState | Nothing to show, failed load |
| Spinner / LoadingState / Skeleton / SkeletonRows | Loading |
| ToastProvider / useToast | Result of an action |
| AppLogo | The logo |

## Exceptions

Deliberate departures from the skill's rules, each with its reason. An exception not listed here is a bug.

- <none>

## Decision log

| Date | Decision | Why |
|---|---|---|
| <YYYY-MM-DD> | Project set up with savile | |
