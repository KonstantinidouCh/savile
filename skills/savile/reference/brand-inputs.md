# Brand inputs — from a palette, a logo or screenshots to a theme

The user may give you any of: a list of colours, a logo, screenshots of an app they like, a font, a website, or nothing. Every case ends the same way: **a filled-in `DESIGN.md` and a `theme.css` whose values come from it.** Components and screens are never touched by a brand change. If they have to be, a component is breaking the token rules; fix the component.

Always record **what you saw** next to **what you decided**, in `DESIGN.md`. "Buttons are pills — the reference app's buttons are fully rounded" lets the next person disagree with a reason. A bare value does not.

## What each input can tell you

| Input | Gives you | Does not give you |
|---|---|---|
| A palette (hex list) | Brand colour, maybe neutrals and status colours | Shape, density, type |
| A logo | The brand colour, the shape language (geometric, rounded, sharp), the weight | Neutrals, status colours, UI patterns |
| Screenshots of an app | The whole **system**: page/card relationship, radii, button shape, density, type, icons, active states | Permission to copy its brand |
| A font file or name | `--font-sans`; whether sizes need adjusting | Anything else |
| A website URL | Colours and type in use; look at it like a screenshot | |
| Nothing | Use the quiet default and say so | |

When inputs disagree (a logo colour and a palette), the explicit palette wins. When the user gives a palette **and** screenshots of another app, take the colours from the palette and the system from the screenshots: that is the most common and most useful combination.

## From a palette

1. **Find the brand colour.** The one the user calls primary; otherwise the most saturated, most distinctive one. Only one colour gets the brand role.
2. **Map every other colour to a role** from [tokens.md](tokens.md#colour-roles), or leave it out. A palette's "accent 2" and "accent 3" usually have no role in a product UI; say so instead of inventing uses for them. Do not create `accent` roles to use them up.
3. **Fill the missing roles.**
   - **Neutrals** (`ink`, `ink-soft`, `muted`, `line`, `surface`): if the palette has greys, use them. If not, use near-neutral greys. They may carry a very slight tint of the brand hue (barely visible), never a visible colour.
   - **`page`** is white unless the brand is a dark product. **`raised`** is white on a light theme.
   - **`on-brand`** is white if white on brand passes 4.5:1, otherwise `ink`.
   - **Status colours** stay conventional (red, amber, green), darkened until they pass 4.5:1 on `page`, with lighter `-inverse` versions for dark grounds.
4. **Resolve clashes.** If the brand is red, `danger` must still be distinguishable: move danger toward a deeper or more orange red and rely on the glyph and the word. If the brand is green, do the same for `success`. Record it.
5. **If the brand fails as text** (under 4.5:1 on white — common for yellow, light green, cyan), keep it for fills and outlines with `on-brand: ink`, and draw links in `ink` with an underline. Record that the brand is "fill-only". Do not invent a darker brand shade as a new role unless the brand guide itself defines one.
6. **Run the contrast script** and fix every failure before moving on.

## From a logo

1. Look at the image. Name the dominant non-neutral colour; that is the brand candidate. Confirm it with the user if there are two strong candidates.
2. Read its **shape language**: geometric and sharp-cornered, or soft and round? Heavy or light? That sets the radius tokens (sharp: control 4, panel 6, card 8, button 6; soft: control 12, panel 16, card 24, button pill) and leans the font choice.
3. A logo's secondary colours are not UI colours unless they map to a role. A multicolour logo stays multicolour in the logo, and the UI uses one brand colour.
4. Place the logo file under `public/` and render it through one `AppLogo` component, never as an `<img>` scattered across screens.

## From screenshots of another app

This is where personalisation happens. Study the screenshots and write down, for each item, the observation and the decision:

| Look at | Questions | Becomes |
|---|---|---|
| Page and cards | White page with grey cards? Grey page with white cards? Dark? Borders, shadows, or neither? | `page`, `surface`, `raised`, card treatment |
| Corners | How round are cards, inputs, dropdowns, buttons? Estimate in px. | `--radius-*` |
| Buttons | Pill, rounded or square? Solid primary? Outlined secondary — how thick? | `--radius-button`, button classes |
| Active state | How does the selected tab, nav item or row look? Pill, underline, fill, bar? | The active style in `Tabs`, nav and `Tr selected` |
| Hover | What changes on hover? | The shared hover class |
| Density | Row height, card padding, gaps. Roomy or compact? | Density rules in `DESIGN.md` |
| Type | Font family (or its feel); how big is body text compared to headings; weights; case | `--font-sans`, size adjustments, case rule |
| Icons | Line or filled? Stroke width? Colour? | Icon rule |
| Colour use | How much brand colour is on screen? Where exactly? | Brand job list (usually: stricter than you think) |

Then:

1. **Take the system, not the brand.** Do not copy the other app's logo, name, illustrations or exact screens. The user wants their app to *feel* like it, carrying their own colours.
2. **Note what not to copy.** If the reference uses a gradient header or emoji, say that you left it out and why.
3. Map the observations into the theme and the few component classes (`components.css`), then show the style-guide screen so the user can compare.

## Fonts

- **The brand has a font** (files supplied, or a licensed web font): add `@font-face` blocks in `theme.css` for the weights actually used (usually 400, 500, 600, 700), `font-display: swap`, and set `--font-sans: "Brand Font", system-ui, sans-serif`. Put the files under `public/fonts/`.
- **No brand font:** use the system stack (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`). It is fast, native and honest for an internal tool. Do not pick a fashionable web font by default.
- **A font that runs large or small** changes the size values, never the number of sizes.

## With no input at all

Use the template theme as it is (a deep green brand, white page, light neutral cards, pill buttons, compact density), tell the user it is a neutral default, and offer to run `brand` when they have a palette, logo or reference.

## Show, then ask

After any brand change, render the style-guide screen (`/style-guide` in the template app) and, if you can, take a screenshot. Show it to the user with the three or four decisions most worth questioning ("I made buttons pills like the reference; your logo is quite sharp, so square buttons would also fit"). One round of feedback on the style guide is cheaper than restyling ten screens.
