export class FilterView {

  constructor() {
    this.filterType = document.getElementById("filter-type");
    this.filterCategory = document.getElementById("filter-category");
  }

  getValues() {
    return {
      type: this.filterType.value,
      category: this.filterCategory.value
    };
  }

  onChange(callback) {
    this.filterType.addEventListener("change", callback);
    this.filterCategory.addEventListener("input", callback);
  }
}
