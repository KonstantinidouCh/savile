# critique — a visual and UX review

Goal: an honest review of how a screen looks and works, with each finding tied to a rule and a concrete fix. A critique changes nothing.

## Get something to look at

In order of preference:

1. Screenshots the user attached. Read every one.
2. The running app: if a browser tool is available, start the dev server, open the screen, and take screenshots at 1280 px and 1024 px wide, in the loading, empty and filled states if you can produce them.
3. A headless browser, when there is no browser tool. Chrome and Edge can screenshot a URL without one. Start the app (`npm run build && npx vite preview --port 4317`), then:

   ```bash
   <path to chrome or msedge> --headless=new --hide-scrollbars --force-prefers-reduced-motion \
     --window-size=1280,1600 --virtual-time-budget=3000 \
     --screenshot=<scratch dir>/screen.png http://localhost:4317/<route>
   ```

   `--force-prefers-reduced-motion` matters: without it the screenshot catches the screen's fade-in halfway and everything looks washed out. Windows: `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`; macOS: `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`.
4. The code alone. Say that the review is from code only and is weaker for it.

Also read `DESIGN.md`, so you judge the screen against this project's decisions rather than your own taste.

## Look, in this order

1. **The job.** What does a user come here to do? Is the primary action obvious within two seconds? Is there exactly one primary button?
2. **Hierarchy.** Does the eye land on the right thing first? Is hierarchy made with weight and space, or with size, colour and icons all at once?
3. **Brand colour.** List every place it appears. Each must be on the job list in [../taste.md](../taste.md#colour).
4. **Consistency.** Same cards, buttons, inputs, tables and badges as the rest of the app? Count the distinct text sizes, radii and greys you can see.
5. **The AI tells.** Go through the table in [../taste.md](../taste.md#the-ai-tells--never-ship-these).
6. **States.** Loading, empty, error, long content. Are they designed or accidental?
7. **Words.** Labels, buttons, empty states, errors: plain, specific, sentence case, the users' vocabulary.
8. **Layout.** Alignment, spacing between versus within groups, one scrollbar, nothing clipped, wide content scrolling inside its card.
9. **Access.** Contrast, focus visible, keyboard path, status not shown by colour alone, hit targets of at least 32 px in dense views and 44 px on touch.

## Report

Lead with the two or three changes that would improve the screen most. Then the full list:

```
- <what you see> — <why it matters, naming the rule> → <the fix, naming the component or token>
```

Separate **problems** (break a rule or hurt the user) from **suggestions** (taste calls the user may reject). For a rearrangement, say what you would move and keep every existing control as it is unless the user asked otherwise.
