# SpendWise — JavaScript Foundation (Week 6)

## Project overview
SpendWise is a personal budget dashboard that introduces JavaScript data processing. The existing dashboard provides a responsive visual overview; the JavaScript foundation now collects a monthly budget and expense amount, validates both inputs, calculates the remaining balance, and prints a clearly labelled summary in the browser console.

All figures entered for this exercise are processed in the browser only. The project does not store financial data, send it to a server, or connect to a bank.

## JavaScript concepts implemented
- **Variables:** `let budget` and `let expenses` hold the values collected from the user. Function-local `const` variables hold values that are not reassigned.
- **Data types:** User input begins as a string. `Number()` converts valid numeric text into JavaScript numbers; `null` represents a cancelled prompt.
- **User input:** The `getAmountFromPrompt()` function uses `prompt()` to collect each amount. It rejects blank, non-numeric, infinite, and negative values, and asks again. Cancelling either prompt safely stops processing.
- **Calculations:** `calculateRemainingBalance(budget, expenses)` subtracts expenses from the budget.
- **Reusable functions:** `getAmountFromPrompt()` handles input and validation, `calculateRemainingBalance()` performs the calculation, `displayBudgetSummary()` formats and reports the result, and `runSpendWise()` coordinates the workflow.
- **Output:** `console.log()` prints the budget, expenses, remaining balance, and a status (within budget, fully used, or over budget). Invalid input is reported with `console.warn()`.

## Project files
- `index.html` — SpendWise dashboard markup; loads the JavaScript file with a deferred script.
- `style.css` — Dashboard styling, responsive layout, and theme variables.
- `script.js` — Prompt-based input, validation, budget calculation, and console output.
- `README.md` — Project overview and implementation notes.

## How to run
1. Open `index.html` in a modern browser.
2. Enter the monthly budget when prompted (for example, `50000`).
3. Enter monthly expenses (for example, `15000`).
4. Open the browser Developer Tools (F12) and select **Console**.
5. Confirm that the labelled summary reports a remaining balance of **KES 35,000** for those example values.

## Test cases
| Budget | Expenses | Expected result |
|---:|---:|---|
| 50,000 | 15,000 | KES 35,000 remaining; within budget |
| 12,000 | 12,000 | KES 0 remaining; budget fully used |
| 10,000 | 12,500 | KES -2,500; over budget |
| 0 | 0 | KES 0 remaining; budget fully used |
| Blank, text, or negative input | — | Warning and prompt repeats |
| Cancel either prompt | — | Processing stops safely |

## Scope and privacy
This is a learning exercise, not a production financial application. The values are not persisted and are lost when the page is refreshed. No authentication, transaction entry, database, or backend service is included.
