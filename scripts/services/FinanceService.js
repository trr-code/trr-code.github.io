import { Transaction } from "../models/Transaction.js";

export class FinanceService {

  constructor(repository) {
    this.repository = repository;
  }

  addTransaction(formData) {
    const transaction = Transaction.fromFormData(formData);
    this.repository.add(transaction);
    return transaction;
  }

  getFiltered({ type = "all", category = "" } = {}) {
    let transactions = this.repository.getAll();

    if (type !== "all") {
      transactions = transactions.filter(t => t.type === type);
    }

    if (category) {
      transactions = transactions.filter(t => t.matchesCategory(category));
    }

    transactions.sort((a, b) =>
      new Date(b.createdAt) - new Date(a.createdAt)
    );

    return transactions;
  }

  getTotals() {
    const all = this.repository.getAll();

    const income = all
      .filter(t => t.isIncome())
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = all
      .filter(t => t.isExpense())
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      income,
      expense,
      balance: income - expense
    };
  }

  deleteTransaction(id) {
    this.repository.delete(id);
  }
}
