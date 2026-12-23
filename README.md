# SpendWise — Interactive Budget Dashboard (Week 6)

## Project overview
SpendWise is a responsive personal budget dashboard. This week's update turns the earlier static layout and console-only JavaScript exercise into an interactive browser application. Users can add and delete expense records, change their monthly budget, and see totals, category progress and budget feedback update immediately.

The project uses sample records for demonstration. Data is held in JavaScript memory and resets when the page is refreshed. It is not connected to a bank or backend.

## Improvements made this week
- Added an expense form with description, amount, category and date fields.
- Added the ability to delete an expense from the transaction history.
- Added a form to update the monthly income/budget.
- Replaced static summary values with totals calculated from the expense records.
- Added dynamic category cards and progress bars.
- Added budget feedback for within-budget, fully-used and over-budget scenarios.
- Added form validation and accessible status messages.

## How conditionals are used
The `if`, `else if` and `else` statements in `renderSummary()` compare the available balance with zero. A negative balance displays an over-budget warning, zero means the budget is fully used, and a positive balance means spending is within budget. Other conditionals validate form input and calculate category progress safely.

## How arrays store data
The `expenses` array stores multiple expense objects. Each object contains an ID, description, category, amount and date. The `categories` array stores category names, descriptions, budget limits and presentation details. New expenses are added with `push()`; deleted records are removed with `splice()`.

## How loops process records
The `for...of` loops calculate the total expenses, calculate each category total, create category options, render category cards and display transaction rows. This avoids creating separate variables or repeated markup for every record.

## How the DOM is updated
The application selects page elements with `document.getElementById()`, creates elements with `document.createElement()`, changes displayed values with `textContent`, and inserts or replaces content with `appendChild()` and `replaceChildren()`. Category progress bars and transaction history are rebuilt from the current arrays after each change. User-entered text is assigned through `textContent` rather than inserted as HTML.

## How events handle user interactions
- The expense form listens for the `submit` event, validates input, adds an object to the array and refreshes the dashboard.
- The transaction list uses a delegated `click` event to detect Delete buttons and remove the matching record.
- The budget form listens for `submit`, validates the new amount and recalculates the dashboard.
- The JavaScript file is loaded with the `defer` attribute so the HTML is parsed before the script initializes.

## Challenges and resolutions
- **Keeping totals consistent:** All summary and category figures are recalculated from the same expense array after every add or delete action.
- **Handling invalid values:** Form validation rejects empty descriptions, non-positive expense amounts, invalid dates and invalid budget values.
- **Avoiding unsafe HTML insertion:** User-provided descriptions are displayed using `textContent`, not interpolated into `innerHTML`.
- **Handling category limits:** Progress bar widths are clamped between 0% and 100%, while the text still reports when a category is over its limit.

## Project files
- `index.html` — dashboard structure and interactive forms.
- `style.css` — responsive dashboard and form styling.
- `script.js` — arrays, loops, conditionals, DOM updates and event listeners.
- `README.md` — project documentation.

## How to run
1. Open `index.html` in a modern browser.
2. Add an expense using the form. The summary, category card and transaction history should update.
3. Delete a transaction. The totals and category progress should recalculate.
4. Change the monthly budget and observe the budget status.
5. Test an expense that pushes spending above the monthly budget to see the over-budget feedback.

## Test checklist
- Add a valid expense and confirm all affected totals update.
- Try an empty description or an amount of zero; the form should reject it.
- Delete an expense and confirm totals decrease.
- Set the monthly budget below total expenses; the dashboard should show **Over budget**.
- Set the budget equal to total expenses; the dashboard should show **Budget fully used**.
- Set the budget above total expenses; the dashboard should show **Within budget**.
- Refresh the page and confirm the illustrative sample data returns.

## Scope
This is a front-end learning project. Expense records and budget values are held in memory only; refreshing the page restores the sample data. No account login, persistent database, bank connection or real financial advice is provided.
