# audit — find where the code breaks the rules

Goal: a report the team can act on, with every finding at `file:line`, grouped by rule, and a fix plan in phases. **An audit changes nothing** unless the user then asks for fixes.

## 1. Run the checker

```bash
node "${CLAUDE_SKILL_DIR}/scripts/audit.mjs" <target>          # default target: src
node "${CLAUDE_SKILL_DIR}/scripts/audit.mjs" <target> --json   # machine-readable
node "${CLAUDE_SKILL_DIR}/scripts/audit.mjs" <target> --summary # counts per rule only
```

It checks, mechanically: hex and `rgb()` colours outside the theme, arbitrary colour and size classes, Tailwind default-palette classes, type sizes outside the six, native `<select>`, raw `<table>` outside the shell, hand-styled `<button>` and `<input>` in screens, `fixed inset-0` overlays without a portal, gradients, `uppercase` outside table headers, network calls outside the API layer, `export default` in shared code, `any`, `h-[calc(100vh…)]`, emoji and marketing words in UI strings, and oversized files.

A line can opt out with a comment that gives the reason: `// savile-ignore <rule-id>: <why>`. Treat every opt-out without a reason as a finding.

If the theme exists, also run `node "${CLAUDE_SKILL_DIR}/scripts/contrast.mjs" src/shared/theme/theme.css`.

## 2. Look for what a script cannot see

Read the worst files and a sample of screens, and check by hand:

- **Duplicate components:** two dropdowns, three modal shells, a table per screen. Search for the concept (`role="dialog"`, `aria-haspopup`, `<table`), not the name.
- **Restated styling:** shared components given their look again through `className`.
- **Layering:** screens importing services or the HTTP client; features importing from sibling features; shared code importing from features.
- **Prop drilling** past two levels; components doing several jobs; logic in JSX.
- **Missing states:** no skeleton, plain-text empty states, errors swallowed or shown as "Something went wrong".
- **View state not in the URL:** tabs and filters lost on Back.
- **Brand colour off its job list:** coloured headings, icon tiles, stat-card accents.
- **The AI tells** in [../taste.md](../taste.md).

## 3. Report

```
## Summary
<one paragraph: overall state, the two or three problems that matter most>

## Findings
### <rule> — <count>
- path/to/File.tsx:42 — <what is wrong> → <the fix, naming the token or component>

## Plan
| Phase | Change | Files | Effort |
```

Order findings by impact, not by count: one hand-rolled modal used on twenty screens matters more than forty hex values in one legacy file. The plan follows the phase order in [init.md](init.md#3b-existing-project). Each phase must leave the app building and working, so the user can commit it on its own.

Do not fix anything until the user picks what to fix.
