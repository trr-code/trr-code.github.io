export class Transaction {

  constructor({ amount, type, category, date, note, id, createdAt }) {
    this.id = id || crypto.randomUUID();
    this.amount = parseFloat(amount);
    this.type = type;
    this.category = category.trim();
    this.date = date;
    this.note = note || "";
    this.createdAt = createdAt || new Date().toISOString();
  }

  static fromFormData({ amount, type, category, date, note }) {
    return new Transaction({ amount, type, category, date, note });
  }

  static fromJSON(obj) {
    return new Transaction(obj);
  }

  isIncome() {
    return this.type === "income";
  }

  isExpense() {
    return this.type === "expense";
  }

  getFormattedAmount() {
    const sign = this.isIncome() ? "+" : "-";
    return `${sign}$${this.amount.toFixed(2)}`;
  }

  matchesCategory(query) {
    if (!query) return true;
    return this.category.toLowerCase().includes(query.toLowerCase());
  }

  toJSON() {
    return {
      id: this.id,
      amount: this.amount,
      type: this.type,
      category: this.category,
      date: this.date,
      note: this.note,
      createdAt: this.createdAt
    };
  }
}
