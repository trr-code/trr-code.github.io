export class TransactionListView {

  constructor() {
    this.listEl = document.getElementById("transaction-list");

    this.listEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-delete");
      if (!btn) return;

      if (confirm("Delete this transaction?")) {
        this.onDeleteCallback(btn.dataset.id);
      }
    });
  }

  onDelete(callback) {
    this.onDeleteCallback = callback;
  }

  render(transactions) {
    this.listEl.innerHTML = "";

    if (transactions.length === 0) {
      this.listEl.innerHTML =
        `<p class="empty-state">No transactions yet. Add one above.</p>`;
      return;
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
          ${t.getFormattedAmount()}
        </div>
        <div class="transaction-actions">
          <button class="btn-delete" data-id="${t.id}">Delete</button>
        </div>
      `;
      this.listEl.appendChild(item);
    });
  }
}
