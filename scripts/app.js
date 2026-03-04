document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("transaction-form");
  const amountInput = document.getElementById("amount");
  const typeInput = document.getElementById("type");
  const categoryInput = document.getElementById("category");
  const dateInput = document.getElementById("date");
  const noteInput = document.getElementById("note");
  const transactionList = document.getElementById("transaction-list");
  const totalIncome = document.getElementById("total-income");
  const totalExpense = document.getElementById("total-expense");
  const balance = document.getElementById("balance");
  const filterType = document.getElementById("filter-type");
  const filterCategory = document.getElementById("filter-category");

  renderTransactions();

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const transaction = new Transaction(
      amountInput.value,
      typeInput.value,
      categoryInput.value,
      dateInput.value,
      noteInput.value
    );

    Storage.add(transaction);
    form.reset();
    renderTransactions();
  });

  filterType.addEventListener("change", renderTransactions);
  filterCategory.addEventListener("change", renderTransactions);

  function renderTransactions() {
    let transactions = Storage.getAll();

    const type = filterType.value;
    const category = filterCategory.value.toLowerCase();

    if (type !== "all") {
      transactions = transactions.filter(t => t.type === type);
    }

    if (category) {
      transactions = transactions.filter(t =>
        t.category.toLowerCase().includes(category)
      );
    }

    transactions.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
      transactionList.innerHTML = `<p class="empty-state">No transactions yet. Add one above.</p>`;
    }

    transactions.forEach(t => {
      const item = document.createElement("div");
      item.classList.add("transaction-item", t.type);
      item.innerHTML = `
        <div class="transaction-info">
          <span class="transaction-category">${t.category}</span>
          <span class="transaction-date">${t.date}</span>
          ${t.note ? `<span class="transaction-note">${t.note}</span>` : ""}
        </div>
        <div class="transaction-amount ${t.type}">
          ${t.type === "income" ? "+" : "-"}$${t.amount.toFixed(2)}
        </div>
        <div class="transaction-actions">
          <button class="btn-delete" data-id="${t.id}">Delete</button>
        </div>
      `;
      transactionList.appendChild(item);
    });

    document.querySelectorAll(".btn-delete").forEach(btn => {
      btn.addEventListener("click", () => {
        if (confirm("Delete this transaction?")) {
          Storage.delete(btn.dataset.id);
          renderTransactions();
        }
      });
    });

    updateTotals();
  }

  function updateTotals() {
    const all = Storage.getAll();

    const income = all
      .filter(t => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = all
      .filter(t => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    totalIncome.textContent = `$${income.toFixed(2)}`;
    totalExpense.textContent = `$${expense.toFixed(2)}`;
    balance.textContent = `$${(income - expense).toFixed(2)}`;

    balance.style.color = income - expense < 0 ? "#e74c3c" : "#2ecc71";
  }
});