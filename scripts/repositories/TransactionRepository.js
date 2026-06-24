import { Transaction } from "../models/Transaction.js";

export class TransactionRepository {

  constructor(storageKey = "transactions") {
    this.storageKey = storageKey;
  }

  getAll() {
    const raw = JSON.parse(localStorage.getItem(this.storageKey)) || [];
    return raw.map(obj => Transaction.fromJSON(obj));
  }

  save(transactions) {
    const data = transactions.map(t => t.toJSON());
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  add(transaction) {
    const transactions = this.getAll();
    transactions.push(transaction);
    this.save(transactions);
  }

  delete(id) {
    const transactions = this.getAll().filter(t => t.id !== id);
    this.save(transactions);
  }

  update(updatedTransaction) {
    const transactions = this.getAll().map(t =>
      t.id === updatedTransaction.id ? updatedTransaction : t
    );
    this.save(transactions);
  }
}
