# Personal Budget & Expense Tracker — Week 2

## Project overview
This project is a static HTML and CSS personal budget tracker. Week 2 builds directly on the Week 1 project by adding a structured expenses table, an upgraded expense form, multimedia content, and advanced CSS selectors.

## Files
- **index.html** — Contains the page structure, expense form, sample expense table, embedded budgeting video, and collapsible usage instructions.
- **style.css** — Controls the layout, colors, form styling, table borders and alternating rows, hover effects, responsive video, and mobile layout.

## Week 2 features
1. **Expense table:** Uses `table`, `thead`, `tbody`, `tr`, `th`, and `td`, with four columns and five sample expense records.
2. **Expense form:** Uses a `form` wrapper, labeled fields with matching IDs, a category dropdown with Food, Transport, Rent, Entertainment, and Other, and an `Add Expense` button with `type="button"`.
3. **Multimedia:** Includes a logo image with `src`, `alt`, and `width` attributes, plus a titled YouTube iframe set to 560 by 315 with no border.
4. **Interactive HTML/CSS elements:** Includes a collapsible `details` and `summary` guide, table row hover styling, and a pointer cursor on the button.
5. **Advanced CSS selectors:** Includes descendant selectors (`.expenses-table tbody td`), a direct child selector (`.add-expense > form`), positional pseudo-class (`tr:nth-child(even)`), negation pseudo-class (`input:not([type="submit"])`), and focus pseudo-class (`input:focus`).

## Run the project
Open `index.html` in a web browser. An internet connection is required to load the remote logo and embedded YouTube video.

## Scope note
This is still a static HTML/CSS assignment. The Add Expense button does not add records yet; JavaScript functionality is planned for a later week.
