# SpendWise — Interactive Budget Dashboard

## Project overview
SpendWise is a responsive personal budget dashboard. Users can add and delete expense records, change their monthly budget, and see totals, category progress and budget feedback update immediately.

The project uses sample records for demonstration. Data is held in JavaScript memory and resets when the page is refreshed. It is not connected to a bank or backend.

## Improvements made
- Added an expense form with description, amount, category and date fields.
- Added the ability to delete an expense from the transaction history.
- Added a form to update the monthly income/budget.
- Replaced static summary values with totals calculated from expense records.
- Added dynamic category cards and progress bars.
- Added budget feedback for within-budget, fully-used and over-budget scenarios.
- Added form validation and accessible status messages.

## JavaScript concepts
- **Conditionals:** `if`, `else if` and `else` in `renderSummary()` evaluate whether spending is within budget, exactly uses the budget, or exceeds it.
- **Arrays:** The `expenses` array stores expense objects; the `categories` array stores category information. Records are added with `push()` and removed with `splice()`.
- **Loops:** `for...of` loops calculate totals and render categories, options and transaction rows.
- **DOM manipulation:** The app uses `getElementById()`, `createElement()`, `textContent`, `appendChild()` and `replaceChildren()` to update the interface.
- **Events:** Form `submit` listeners add expenses and update the budget; a delegated `click` listener deletes transactions.
- **Validation and safety:** Invalid values are rejected, and user-entered descriptions are rendered with `textContent` rather than inserted as HTML.

## Deployment — GitHub and Netlify

**Live website:** https://personal-budget-tracker-jihs.netlify.app/

- **Source repository:** https://github.com/uwizogloire/personal-budget-tracker
- **Hosting provider:** Netlify
- **Production branch:** `main`
- **Build command:** Not set (the project is a static HTML/CSS/JavaScript site and does not require a build step).
- **Publish directory:** Netlify's project settings currently show this as not set.
- **Production visibility:** Public.

The Netlify production site is linked to the GitHub repository. The intended continuous-deployment workflow is to commit and push changes to `main`, after which Netlify should create and publish a new production deploy. The automatic deployment test is being verified as part of this assignment; do not assume it passed until the new GitHub commit appears as a successful Netlify production deploy.

## Challenges and lessons learned
- **Repository connection:** Confirming the correct GitHub repository and production branch is essential so the deployed site receives the intended source changes.
- **Public access:** Production visibility must be public for assessors to open the live URL without signing in.
- **Static deployment:** A plain HTML/CSS/JavaScript project does not need a framework build command.
- **Continuous deployment:** A GitHub commit is only evidence of a successful workflow when Netlify also reports a successful deploy for that commit.
- **Testing:** The live site should be checked after deployment, including the main dashboard and add/delete/update interactions.

## Project files
- `index.html` — dashboard structure and interactive forms.
- `style.css` — responsive dashboard and form styling.
- `script.js` — arrays, loops, conditionals, DOM updates and event listeners.
- `README.md` — project and deployment documentation.

## How to test the application
1. Open the live website.
2. Add a valid expense and confirm the summary, category card and transaction history update.
3. Delete a transaction and confirm totals recalculate.
4. Change the monthly budget and observe the budget status.
5. Set a budget below total expenses to test the over-budget message.
6. Refresh the page and confirm the illustrative sample data returns.

## Scope and limitations
This is a front-end learning project. Expense records and budget values are held in memory only; refreshing the page restores the sample data. It has no account login, persistent database or bank connection.
