# SpendWise Dashboard Shell — Week 4

## Project overview
SpendWise is a responsive, static personal-finance dashboard shell built as the next stage of the Personal Budget & Expense Tracker. This week focuses on page structure and visual layout with CSS Grid and Flexbox. All figures and transactions are illustrative sample content; there is no JavaScript or live financial data.

## Dashboard structure
- **Sidebar/navigation:** Brand, workspace links, plan prompt, and account profile.
- **Header:** Dashboard title, selected month, period control, and notification control.
- **Summary cards:** Total balance, monthly income, and monthly expenses.
- **Spending categories:** Six cards for Food & groceries, Transport, Rent & housing, Entertainment, Savings, and Utilities. Each card includes a sample amount, budget, progress indicator, and remaining amount.
- **Recent activity:** Three illustrative transaction rows.

## Layout techniques
- **CSS Grid** defines the overall two-column dashboard shell, the three-column summary area, and the category-card grid.
- **Flexbox** arranges the sidebar navigation, header controls, summary-card content, category-card content, and transaction rows.
- No absolute positioning is used for the page layout.

## Theme and responsive behavior
- The `:root` selector defines the brand, accent, surface, background, primary-text, secondary-text, border, status, and supporting palette tokens.
- A `@media (max-width: 767px)` breakpoint changes the dashboard shell to a single-column layout and stacks the summary and category cards for narrow screens.
- The dark theme is implemented inside `@media (prefers-color-scheme: dark)` by overriding only `:root` custom properties.
- Category cards have hover and keyboard-focus micro-interactions using transform and box-shadow transitions of 200ms.

## Files
- **index.html** — Semantic dashboard structure and realistic static sample content.
- **style.css** — Theme tokens, Grid and Flexbox layouts, responsive breakpoint, focus states, micro-interactions, and dark-theme variable overrides.
- **README.md** — Project overview and explanation of the implementation.

## Run and verify
Open `index.html` in a browser. To verify the mobile layout, open browser DevTools, enable the Device Toolbar, and set the viewport below 768px (for example, 390px wide). The page should show a single-column shell with stacked summary and category cards.

To verify the dark theme, enable the operating system/browser preference for dark color scheme. The stylesheet uses `prefers-color-scheme: dark`.

## Scope
This is a visual dashboard shell only. Navigation links are section anchors and the period/notification controls are visual placeholders. No transaction management, calculations, persistence, authentication, or backend integration is implemented.
