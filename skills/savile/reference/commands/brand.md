# brand — derive the look from a palette, a logo or screenshots

Goal: change how the app looks by changing **only** `DESIGN.md`, `src/shared/theme/theme.css` and, where the shape language demands it, `src/shared/theme/components.css`. No screen and no component file changes. If one has to, it is breaking the token rules; report it and fix it as a separate change.

## Steps

1. **Collect the inputs** from the arguments and the conversation: hex values, image paths, screenshot paths, a font, a URL. Read every image you were given. If there is nothing, ask once for a palette, a logo or a reference app, and offer the neutral default.
2. **Read** the current `DESIGN.md` and `theme.css`, so you change values rather than structure.
3. **Derive** decisions with [../brand-inputs.md](../brand-inputs.md). For each role and token, write down the observation and the decision.
4. **Write `DESIGN.md` first**: the palette table (role, value, why), type, shape, density, icons, and an entry in the decision log with today's date.
5. **Write `theme.css`** from `DESIGN.md`. Keep every role; change values. Fonts: add `@font-face` blocks and files if a brand font was supplied.
6. **If the shape language changed** (square buttons instead of pills, bordered cards instead of flat), adjust the `ui-*` classes in `components.css`. That file is the only place a visual treatment is defined.
7. **Check contrast:** `node "${CLAUDE_SKILL_DIR}/scripts/contrast.mjs" src/shared/theme/theme.css`. Every failure is fixed, or recorded in `DESIGN.md` with the reason it is acceptable (for example "brand is fill-only; links use ink").
8. **Check that nothing else needed changing:** `node "${CLAUDE_SKILL_DIR}/scripts/audit.mjs" src`. Hex values or default-palette classes in screens mean the re-skin did not reach them.
9. **Show it.** Build, open `/style-guide`, and take a screenshot if a browser tool is available. Present it with the three or four decisions most worth questioning, each with the alternative.

## Output

- The palette as a table: role, old value, new value, reason.
- Contrast results.
- Decisions the user should confirm, each with an alternative.
- What was deliberately not taken from a reference (its gradient, its emoji, its logo).
