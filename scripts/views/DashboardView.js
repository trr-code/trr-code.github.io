export class DashboardView {

  constructor() {
    this.totalIncomeEl = document.getElementById("total-income");
    this.totalExpenseEl = document.getElementById("total-expense");
    this.balanceEl = document.getElementById("balance");
  }

  update({ income, expense, balance }) {
    this.totalIncomeEl.textContent = `$${income.toFixed(2)}`;
    this.totalExpenseEl.textContent = `$${expense.toFixed(2)}`;
    this.balanceEl.textContent = `$${balance.toFixed(2)}`;
    this.balanceEl.style.color = balance < 0 ? "#e74c3c" : "#2ecc71";
  }
}
