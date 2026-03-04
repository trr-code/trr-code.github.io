const Storage = {
  getAll() {
    return JSON.parse(localStorage.getItem("transactions")) || [];
  },

  save(transactions) {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  },

  add(transaction) {
    const transactions = this.getAll();
    transactions.push(transaction);
    this.save(transactions);
  },

  delete(id) {
    const transactions = this.getAll().filter(t => t.id !== id);
    this.save(transactions);
  },

  update(updatedTransaction) {
    const transactions = this.getAll().map(t =>
      t.id === updatedTransaction.id ? updatedTransaction : t
    );
    this.save(transactions);
  }
};