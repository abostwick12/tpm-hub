# Platform One · Today

The first screen answers three questions. What needs a decision before noon? What would it change? Who needs a reply?

[Today.svg](Today.svg) is the editable desktop artboard. It contains separate named groups, editable labels, vector icons and embedded artwork. Open it in a browser or a vector editor. Editors that ignore embedded fonts may need local copies of Source Serif 4 and DM Sans. [Platform-One.html](../../Platform-One.html) is the approved interactive reference for spacing, states, navigation and all screen sizes. It works offline.

## Source of truth

| Element | Source under [today-prototype/src](../../today-prototype/src/) |
| --- | --- |
| Fixed navigation, Today, search, drafts, schedule and decision review | [App.jsx](../../today-prototype/src/App.jsx) |
| Pending requests, rotation, draft and handled states | [Slack.jsx](../../today-prototype/src/Slack.jsx) |
| Seven fictional evidence records, messages and two follow-ups | [brief.js](../../today-prototype/src/brief.js) |
| Typography, spacing, colors, media queries and motion | [styles.css](../../today-prototype/src/styles.css) |
| Original imagery | [Lake panorama](../../today-prototype/src/morning-lake.png) · [Platform One mark](../../today-prototype/src/mark.png) · [Slack mark](../../today-prototype/src/slack-icon.svg) |

The reference at commit `571a011fe768d29e5430f4bf48302ba138fddaa0` has SHA-256 `52b40933133111f5f9c9182731ea7f0cb93f65ed0bdf7ccba6b59fd4d4131427`. Use the locked dependencies. The build embeds the fonts, images and application code in a single HTML file.

## Layout and interaction

- **981 px and wider** — Keep the left navigation fixed. Set the decision and Slack replies side by side beneath the lake scene. Put the follow-ups below both columns.
- **701–980 px** — Keep the left navigation fixed. Stack the decision, replies and follow-ups in that order.
- **700 px and narrower** — A sticky header opens the navigation from the left. Keep the same destinations. At 580 px and below, let the illustration sit beneath the greeting and shortcuts.
- **Styling** — Use Source Serif 4 for titles, dates and the italic first name. Set controls and body text in DM Sans. Use ivory `#faf9f5`, ink `#172e35`, teal `#096258`, muted text `#59696d`, borders `#e1e3dd` and warm accents `#a3411e`. The white panels have 18 px corners on desktop. Preserve visible keyboard focus and the reduced-motion setting.
- **Feedback** — Keep pending requests visible together. Highlight one at a time, rotating every ten seconds. Pause on hover, keyboard focus and open panels. Reduced motion starts the rotation paused. Details open from the right. Escape closes the panel.

## Replay on the rebuilt file

Start with a fresh page at Friday, May 14, 10:20 AM. Everything here is fictional. The clock stays fixed. The demo never sends a message or changes the official plan.

| Try | Expected observation |
| --- | --- |
| At 1366 × 880 and 807 × 632, choose **2 follow-ups** and then **Today**. | The sidebar stays in place while the page scrolls. The first view has two columns and the second stacks them. |
| At 390 × 844, open the menu and select **Slack replies**. | The left drawer leads to three requests. No horizontal scrolling is required. |
| Open **View 7 sources**, then compare the schedules on Today. | Seven records are available. May 24 is the current forecast. May 21 is conditional on approval, on-time delivery, Messaging readiness and passing tests. |
| Open **Would one day be enough?** and compare delivery on May 17 and May 18. | With May 17 delivery, borrowing May 18 alone could preserve May 21. Either staffing change needs approval. With May 18 delivery both plans point to May 24. The next question goes to Reservations. Closing restores the unchanged forecast. |
| In **Draft request**, edit both versions and switch back. Inspect the sources and go back. | The two-day proposal and one-day exception retain separate edits. Neither is approved. |
| Edit Eli’s draft, mark it handled, then reopen it from **History**. | The pending count moves from three to two and back. The edit survives. Booking A-417 stays pending until Reservations checks the original attempt. |
| Choose Andrew’s profile and **Reset demo**. | Three pending replies, two follow-ups, the original drafts and the May 24 forecast return. |

A build match establishes that the HTML bytes agree. Record browser observations separately. The four Sites tests cover hosting and packaging.
