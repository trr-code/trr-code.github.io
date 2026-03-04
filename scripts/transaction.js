class Transaction {
  constructor(amount, type, category, date, note) {
    this.id = crypto.randomUUID();
    this.amount = parseFloat(amount);
    this.type = type;
    this.category = category;
    this.date = date;
    this.note = note || "";
    this.createdAt = new Date().toISOString();
  }
}