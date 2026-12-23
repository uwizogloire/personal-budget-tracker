/*
 * SpendWise — Week 6 JavaScript foundation
 * Collects budget and expense amounts, validates input, and reports the balance.
 */

function getAmountFromPrompt(label) {
  while (true) {
    const response = prompt(`Enter your monthly ${label} amount in KES:`);

    if (response === null) {
      return null;
    }

    const amountText = response.trim();
    const amount = Number(amountText);

    if (amountText !== "" && Number.isFinite(amount) && amount >= 0) {
      return amount;
    }

    console.warn(`Invalid ${label} amount. Enter a number greater than or equal to zero.`);
  }
}

function calculateRemainingBalance(budget, expenses) {
  return budget - expenses;
}

function displayBudgetSummary(budget, expenses) {
  const remainingBalance = calculateRemainingBalance(budget, expenses);
  const currency = new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 2
  });

  console.log("========== SpendWise Budget Summary ==========");
  console.log(`Monthly budget:   ${currency.format(budget)}`);
  console.log(`Monthly expenses: ${currency.format(expenses)}`);
  console.log(`Remaining balance: ${currency.format(remainingBalance)}`);

  if (remainingBalance < 0) {
    console.log("Status: Over budget.");
  } else if (remainingBalance === 0) {
    console.log("Status: Budget fully used.");
  } else {
    console.log("Status: Within budget.");
  }

  console.log("===============================================");
}

function runSpendWise() {
  let budget = getAmountFromPrompt("budget");

  if (budget === null) {
    console.log("SpendWise setup cancelled. No data was processed.");
    return;
  }

  let expenses = getAmountFromPrompt("expenses");

  if (expenses === null) {
    console.log("SpendWise setup cancelled. No data was processed.");
    return;
  }

  displayBudgetSummary(budget, expenses);
}

runSpendWise();
