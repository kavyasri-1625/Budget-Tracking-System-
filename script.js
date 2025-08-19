let totalIncome = 0;
let totalExpenses = 0;

const incomeBox = document.querySelector("#total-income");
const expensesBox = document.querySelector("#total-expenses");
const balanceBox = document.querySelector("#balance");
const transactionTable = document.querySelector("#transaction-table tbody");

// Add transaction when table clicked
transactionTable.addEventListener("click", () => {
  const description = prompt("Enter description:");
  if (!description) return;

  const type = prompt("Enter type (income/expense):").toLowerCase();
  if (type !== "income" && type !== "expense") {
    alert("Invalid type! Please enter 'income' or 'expense'.");
    return;
  }

  const amount = parseFloat(prompt("Enter amount (₹):"));
  if (isNaN(amount) || amount <= 0) {
    alert("Invalid amount!");
    return;
  }

  const date = new Date().toLocaleDateString();

  // Update totals
  if (type === "income") {
    totalIncome += amount;
  } else {
    totalExpenses += amount;
  }

  // Update UI
  incomeBox.textContent = `₹${totalIncome}`;
  expensesBox.textContent = `₹${totalExpenses}`;
  balanceBox.textContent = `₹${totalIncome - totalExpenses}`;

  // Add new row
  const row = transactionTable.insertRow();
  row.innerHTML = `
    <td>${description}</td>
    <td>${type}</td>
    <td>₹${amount}</td>
    <td>${date}</td>
  `;
});