/*
 * SpendWise — Week 6 interactive dashboard
 * Demonstrates arrays, loops, conditionals, DOM manipulation and events.
 */

const categories = [
  { name: "Food & groceries", description: "Daily meals and shopping", budget: 12000, icon: "⌁", className: "food-icon", progressClass: "food-progress", tag: "ESSENTIALS" },
  { name: "Transport", description: "Fuel, fares and travel", budget: 8000, icon: "↗", className: "transport-icon", progressClass: "transport-progress", tag: "ESSENTIALS" },
  { name: "Rent & housing", description: "Rent and home costs", budget: 15000, icon: "⌂", className: "rent-icon", progressClass: "rent-progress", tag: "ESSENTIALS" },
  { name: "Entertainment", description: "Movies, outings and fun", budget: 5000, icon: "✧", className: "fun-icon", progressClass: "fun-progress", tag: "LIFESTYLE" },
  { name: "Savings", description: "Future plans and goals", budget: 10000, icon: "◇", className: "savings-icon", progressClass: "savings-progress", tag: "GOALS" },
  { name: "Utilities", description: "Power, water and internet", budget: 6000, icon: "ϟ", className: "utilities-icon", progressClass: "utilities-progress", tag: "ESSENTIALS" }
];

// An array of objects stores multiple expense records.
let expenses = [
  { id: 1, description: "Monthly groceries", category: "Food & groceries", amount: 8500, date: "2026-12-22" },
  { id: 2, description: "Monthly transport", category: "Transport", amount: 4200, date: "2026-12-21" },
  { id: 3, description: "Monthly rent", category: "Rent & housing", amount: 15000, date: "2026-12-20" },
  { id: 4, description: "Weekend outing", category: "Entertainment", amount: 2300, date: "2026-12-19" },
  { id: 5, description: "Savings contribution", category: "Savings", amount: 5000, date: "2026-12-18" },
  { id: 6, description: "Water and electricity", category: "Utilities", amount: 750, date: "2026-12-17" }
];

let monthlyIncome = 120000;
let nextExpenseId = 7;

const currencyFormatter = new Intl.NumberFormat("en-KE", {
  style: "currency",
  currency: "KES",
  maximumFractionDigits: 2
});

const expenseForm = document.getElementById("expense-form");
const budgetForm = document.getElementById("budget-form");
const categorySelect = document.getElementById("expense-category");
const activityList = document.getElementById("activity-list");

function formatCurrency(amount) {
  return currencyFormatter.format(amount);
}

function getTotalExpenses() {
  let total = 0;
  // Loop through every record instead of adding separate variables.
  for (const expense of expenses) {
    total += expense.amount;
  }
  return total;
}

function getCategoryTotal(categoryName) {
  let total = 0;
  for (const expense of expenses) {
    if (expense.category === categoryName) {
      total += expense.amount;
    }
  }
  return total;
}

function createCategoryOptions() {
  for (const category of categories) {
    const option = document.createElement("option");
    option.value = category.name;
    option.textContent = category.name;
    categorySelect.appendChild(option);
  }
}

function renderSummary() {
  const totalExpenses = getTotalExpenses();
  const balance = monthlyIncome - totalExpenses;

  document.getElementById("income-value").textContent = formatCurrency(monthlyIncome);
  document.getElementById("expenses-value").textContent = formatCurrency(totalExpenses);
  document.getElementById("balance-value").textContent = formatCurrency(balance);
  document.getElementById("expense-caption").textContent = expenses.length + (expenses.length === 1 ? " recorded expense" : " recorded expenses");

  const status = document.getElementById("budget-status");
  const caption = document.getElementById("balance-caption");
  const tip = document.getElementById("budget-tip-text");

  // Conditional statements select feedback based on the current balance.
  if (balance < 0) {
    status.textContent = "Over budget";
    caption.textContent = "You have exceeded your budget";
    tip.textContent = "You are " + formatCurrency(Math.abs(balance)) + " over budget. Review expenses or update your budget.";
    status.classList.add("over-limit");
  } else if (balance === 0) {
    status.textContent = "Budget fully used";
    caption.textContent = "No balance remaining";
    tip.textContent = "Your full budget has been used. Avoid adding more spending unless you increase the budget.";
    status.classList.remove("over-limit");
  } else {
    status.textContent = "Within budget";
    caption.textContent = "Available after expenses";
    tip.textContent = "You have " + formatCurrency(balance) + " available. Continue tracking your spending.";
    status.classList.remove("over-limit");
  }
}

function renderCategories() {
  const container = document.getElementById("category-grid");
  container.replaceChildren();

  for (const category of categories) {
    const spent = getCategoryTotal(category.name);
    const remaining = category.budget - spent;
    const percentage = category.budget === 0 ? 0 : Math.round((spent / category.budget) * 100);
    const safePercentage = Math.min(Math.max(percentage, 0), 100);

    const card = document.createElement("article");
    card.className = "category-card";
    card.tabIndex = 0;

    const top = document.createElement("div");
    top.className = "category-top";
    const icon = document.createElement("span");
    icon.className = "category-icon " + category.className;
    icon.textContent = category.icon;
    icon.setAttribute("aria-hidden", "true");
    const tag = document.createElement("span");
    tag.className = "category-tag";
    tag.textContent = category.tag;
    top.append(icon, tag);

    const details = document.createElement("div");
    details.className = "category-details";
    const title = document.createElement("h3");
    title.textContent = category.name;
    const description = document.createElement("p");
    description.textContent = category.description;
    details.append(title, description);

    const amounts = document.createElement("div");
    amounts.className = "category-amount";
    const spentText = document.createElement("strong");
    spentText.textContent = formatCurrency(spent);
    const budgetText = document.createElement("span");
    budgetText.textContent = "of " + formatCurrency(category.budget);
    amounts.append(spentText, budgetText);

    const track = document.createElement("div");
    track.className = "progress-track";
    track.setAttribute("role", "progressbar");
    track.setAttribute("aria-label", category.name + " budget used");
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", String(category.budget));
    track.setAttribute("aria-valuenow", String(Math.min(spent, category.budget)));
    const fill = document.createElement("span");
    fill.className = "progress-fill " + category.progressClass;
    fill.style.width = safePercentage + "%";
    track.appendChild(fill);

    const footer = document.createElement("div");
    footer.className = "category-footer";
    const usage = document.createElement("span");
    usage.textContent = percentage + "% of budget used";
    const remainingText = document.createElement("span");
    remainingText.className = "remaining";
    if (remaining < 0) {
      remainingText.textContent = formatCurrency(Math.abs(remaining)) + " over";
      remainingText.classList.add("over-limit");
    } else {
      remainingText.textContent = formatCurrency(remaining) + " left";
    }
    footer.append(usage, remainingText);
    card.append(top, details, amounts, track, footer);
    container.appendChild(card);
  }
}

function renderExpenses() {
  activityList.replaceChildren();
  const emptyState = document.getElementById("empty-state");
  emptyState.hidden = expenses.length !== 0;

  // Render newest records first using a loop over a reversed copy.
  const newestFirst = [...expenses].reverse();
  for (const expense of newestFirst) {
    const row = document.createElement("div");
    row.className = "activity-row";

    const symbol = document.createElement("span");
    const category = categories.find((item) => item.name === expense.category);
    symbol.className = "activity-symbol " + (category ? category.className : "");
    symbol.textContent = category ? category.icon : "•";
    symbol.setAttribute("aria-hidden", "true");

    const name = document.createElement("div");
    name.className = "activity-name";
    const description = document.createElement("strong");
    description.textContent = expense.description;
    const metadata = document.createElement("span");
    metadata.textContent = expense.category + " · " + expense.date;
    name.append(description, metadata);

    const amount = document.createElement("strong");
    amount.className = "activity-value";
    amount.textContent = "− " + formatCurrency(expense.amount);

    const removeButton = document.createElement("button");
    removeButton.className = "activity-delete";
    removeButton.type = "button";
    removeButton.textContent = "Delete";
    removeButton.dataset.expenseId = String(expense.id);
    removeButton.setAttribute("aria-label", "Delete " + expense.description);

    row.append(symbol, name, amount, removeButton);
    activityList.appendChild(row);
  }

  document.getElementById("transaction-count").textContent =
    expenses.length + (expenses.length === 1 ? " record" : " records");
}

function renderDashboard() {
  renderSummary();
  renderCategories();
  renderExpenses();
}

expenseForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const descriptionInput = document.getElementById("expense-description");
  const amountInput = document.getElementById("expense-amount");
  const dateInput = document.getElementById("expense-date");
  const message = document.getElementById("form-message");
  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categorySelect.value;
  const date = dateInput.value;

  if (!description || !Number.isFinite(amount) || amount <= 0 || !date || !categories.some((item) => item.name === category)) {
    message.textContent = "Enter a description, a valid amount, category and date.";
    message.classList.add("error");
    return;
  }

  expenses.push({ id: nextExpenseId++, description, category, amount, date });
  expenseForm.reset();
  dateInput.value = new Date().toISOString().slice(0, 10);
  message.textContent = "Expense added. Your dashboard has been updated.";
  message.classList.remove("error");
  renderDashboard();
});

activityList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-expense-id]");
  if (!button) return;

  const expenseId = Number(button.dataset.expenseId);
  const recordIndex = expenses.findIndex((expense) => expense.id === expenseId);
  if (recordIndex === -1) return;

  expenses.splice(recordIndex, 1);
  renderDashboard();
});

budgetForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const incomeInput = document.getElementById("monthly-income");
  const message = document.getElementById("budget-message");
  const newIncome = Number(incomeInput.value);

  if (!Number.isFinite(newIncome) || newIncome < 0 || incomeInput.value.trim() === "") {
    message.textContent = "Enter a valid budget of zero or more.";
    message.classList.add("error");
    return;
  }

  monthlyIncome = newIncome;
  message.textContent = "Monthly budget updated successfully.";
  message.classList.remove("error");
  renderDashboard();
});

function initializeSpendWise() {
  document.getElementById("monthly-income").value = String(monthlyIncome);
  document.getElementById("expense-date").value = new Date().toISOString().slice(0, 10);
  document.getElementById("current-period").textContent =
    new Date().toLocaleDateString("en-KE", { month: "long", year: "numeric" });
  createCategoryOptions();
  renderDashboard();
}

initializeSpendWise();
