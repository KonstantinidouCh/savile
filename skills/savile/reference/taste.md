# Taste — how to make a UI that does not look AI-generated

An AI-generated UI is easy to recognise because it decorates instead of deciding: gradients, glowing shadows, a coloured icon tile over every heading, brand colour everywhere, five badge colours, Title Case labels, emoji. Each choice looks harmless on its own. Together they say nobody made a decision.

The cure is **restraint and meaning**. Make few visual decisions, make each one mean something, and repeat it everywhere. A user should be able to learn what the brand colour means, what a card is, and what a hover does, and then rely on it on every screen.

## Start from a real reference, not from nothing

A good look is copied from a product that already works, not invented. Before a restyle, ask for (or look at) a reference: the client's own mobile app, their website, a screenshot of a tool the users like. Take its **system**: how the page relates to the cards, the corner radii, the button shape, the density, the icon style, how it shows a selected item. Do not take its brand (logo, name, illustrations). See [brand-inputs.md](brand-inputs.md).

With no reference, the default is quiet: white page, light neutral cards, ink text, one brand colour used sparingly.

## Colour

- **The brand colour has a job list, and decoration is not on it.** It is for: the primary action button, an active / selected / current state (active tab, selected row, active nav item, current step, sort column, checked control), focus rings, text links and link-style buttons, hover text, the logo, the spinner, an "in progress" status.
- **Neutral by default.** Headings, key figures, icon boxes, count badges, section accent bars and chart titles are ink or ink-soft, not brand.
- **Status colours keep their meaning.** Green is success, amber is waiting or warning, red is error or destructive, grey is stopped or unknown. Never use green for "nice" or red for "important".
- **Colour never works alone.** A status repeats its colour with a glyph (check, cross, dot, clock) and a word, so it still reads in greyscale and for colour-blind users.
- **An unknown value is neutral, never a success.** A status the code does not recognise gets the grey look.
- **No gradients.** Not on buttons, headers, sidebars, cards or text. A flat fill is always the better choice.
- **No glow, no glass.** No coloured shadows under buttons, no `backdrop-blur` on surfaces. The one sanctioned blur is a modal's backdrop.
- **Grey on colour is unreadable.** Text on a brand or status fill is `on-brand` or white, never ink-soft.

## Surfaces

- **One card style.** A card is the `surface` colour on the `page` colour, with the card radius, and nothing else: no border plus shadow plus background all at once. Choose one separator (the background difference) and keep it.
- **Never a card inside a card.** A box that must stand out inside a card uses the `raised` colour (usually white) with the panel radius, normally without a border.
- **Shadows mean "above".** Only things that float use a shadow: dropdowns, popovers, modals, toasts, and a clickable card while it is hovered. A resting card is flat.
- **Corners follow a rule, not a mood.** Cards and modals: card radius. Dropdowns, popovers and boxes nested in a card: panel radius. Inputs: control radius. Buttons, chips, badges, avatars: full (or the brand's button radius). The values come from the theme.

## Type

- **Six sizes.** `xs` captions and table headers, `sm` body and controls, `base` emphasised body and card titles, `lg` section headings, `xl` page headings, `2xl` key figures. If a design needs a seventh, the design is wrong.
- **Hierarchy from weight and space first.** A section heading is `lg` bold with space above it, not a bigger font plus a colour plus an icon.
- **Sentence case everywhere.** "Save draft", "Current step", "Shared with me". Not "Save Draft", not "CURRENT STEP". Names of pages and products keep their capitals.
- **Uppercase lives in one place:** table header cells, small and letter-spaced. Nowhere else, including eyebrows above headings.
- **One font family** (plus a mono for code). A brand font if the brand has one; otherwise the system stack. Do not default to a trendy font because it is popular.
- **Numbers in tables and counters are `tabular-nums`**, so columns of figures line up.

## Icons

- **Line icons, one stroke width, ink colour.** Pick one icon style for the whole app and draw every icon in it. Filled icons only where a state needs it (a filled star for "favourite").
- **An icon must help someone scan.** Navigation items, list rows and buttons whose label is long can carry one. A heading does not need an icon, and a card title certainly does not need a coloured tile behind one.
- **No emoji in the UI.** Not in buttons, headings, empty states or toasts.

## Density and spacing

- **Compact by default** for tools people use all day: card padding `p-4`, gaps `gap-3`, table cells `py-2.5 px-4`, page gutter `px-5 pt-5`. Consumer screens may breathe more; record the choice in `DESIGN.md`.
- **Tighten spacing before shrinking type.** When something does not fit, remove padding and gaps first. The six sizes stay the same.
- **Space groups things.** More space between groups than inside them. Use a divider only when space alone cannot separate two things.
- **Alignment is the cheapest polish.** Left edges line up, labels line up, numbers right-align in tables.

## Interaction

- **One hover behaviour everywhere.** The project picks it once (for example: the item keeps its background and its text and icon turn brand) and puts it in a shared class. Every hoverable row, nav item, menu option and secondary button uses that class.
- **The selected state is not the hover state.** Selected items keep their own colours while hovered.
- **One primary button per view or dialog.** Everything else is secondary or ghost. Destructive confirmations use the danger button, and only in the confirmation itself.
- **Loading is shown in place.** A button that is working shows a spinner beside its label and is disabled. A first load shows skeletons shaped like the content. Never a blank screen, never a full-page spinner for a partial reload.
- **Motion is short and functional.** 150–200 ms, under 300 ms always, ease-out. Screens fade in; modals and dropdowns scale in; nothing bounces. Every animation respects `prefers-reduced-motion`.
- **Show a tooltip (`title`) on anything truncated** and on badges whose meaning is not obvious.

## Words

UI text is part of the design, and generated copy is the fastest giveaway.

- **Say what it is, plainly.** "3 requests waiting for you", not "Welcome back! Let's get things done ✨".
- **Buttons are a verb, usually with an object:** "Save draft", "Submit request", "Add member". Not "OK", not "Submit" when there are two kinds of submit, not "Let's go".
- **No marketing words in a product:** seamless, effortless, powerful, unlock, elevate, supercharge, next-level, magic, delightful.
- **No exclamation marks** in labels, toasts or errors.
- **Errors say what happened and what to do:** "The file is larger than 10 MB. Choose a smaller file." Not "Oops! Something went wrong."
- **Empty states say why it is empty and what to do next:** "No requests yet. Requests you submit appear here." plus a "New request" button.
- **Use the users' words** for things in their domain, and the same word for the same thing on every screen.

## The AI tells — never ship these

| Tell | Do instead |
|---|---|
| Purple-to-blue (or any) gradient on a hero, button, sidebar or text | Flat brand fill, used only where the brand colour has a job |
| A rounded-square coloured icon tile above or beside every heading or card title | No icon, or a plain line icon in ink where it helps scanning |
| Cards with a border **and** a shadow **and** a tinted background | One card style: surface on page, nothing else |
| A card inside a card inside a card | One card; nested content uses the raised colour or space |
| Stat cards with a coloured left border, a coloured icon and a coloured trend arrow | Neutral figure in `2xl`, label in `xs`; colour only if the number has a status |
| Three-column "feature" grid of icon + title + two lines, on an internal tool | Show the user's actual data or next action |
| Hero eyebrow chip ("✨ New") above a heading | Nothing; the heading is enough |
| Title Case Or UPPERCASE LABELS everywhere | Sentence case; uppercase only in table headers |
| Seven text sizes, two of them arbitrary (`text-[13px]`) | The six theme sizes |
| Grey text on a coloured background | `on-brand` or white text on fills |
| Coloured shadows and glows under buttons | Flat button; hover changes fill or outline |
| Glassmorphism panels with `backdrop-blur` | Opaque surfaces; blur only behind a modal |
| A spinner in the middle of a blank page | Skeleton shaped like the content |
| Emoji in headings, buttons or toasts | Words, and a line icon if one helps |
| "Oops! Something went wrong." | What happened and what to do |
| Every badge a different colour so the page looks lively | Badge colour comes from status meaning, defined once |
| Fifteen slightly different text inputs across the app | One `<Field>` + control, everywhere |

## When you are asked to change a screen

- **Rearranging is not restyling.** If the user asks to move sections, condense details or use space better, keep the buttons, controls and styling exactly as they are. Moving things is the task; repainting them is not. If you think something else should change, say so and let the user decide.
- **Do not remove information to make a layout cleaner.** If a field has no place in the new layout, ask where it should go.
- **Name things the user would recognise.** If a section label is internal jargon ("current holders"), ask what the users call it before inventing a label.

## The test before handing off

Look at the screen (a screenshot if you can get one) and ask:

1. Where is the brand colour? Does each use mean something on the job list above?
2. How many text sizes, corner radii and greys are visible? Are they all from the theme?
3. Is there anything decorative that could be removed without losing information?
4. Does it look like the other screens of this app — same cards, same buttons, same table?
5. Would a user know what to do first?
