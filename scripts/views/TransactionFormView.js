export class TransactionFormView {

  constructor() {
    this.form = document.getElementById("transaction-form");
    this.amountInput = document.getElementById("amount");
    this.typeInput = document.getElementById("type");
    this.categoryInput = document.getElementById("category");
    this.dateInput = document.getElementById("date");
    this.noteInput = document.getElementById("note");
  }

  onSubmit(callback) {
    this.form.addEventListener("submit", (e) => {
      e.preventDefault();

      const formData = {
        amount: this.amountInput.value,
        type: this.typeInput.value,
        category: this.categoryInput.value,
        date: this.dateInput.value,
        note: this.noteInput.value
      };

      callback(formData);
      this.form.reset();
    });
  }
}
