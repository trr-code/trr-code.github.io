import { TransactionRepository } from "./repositories/TransactionRepository.js";
import { FinanceService } from "./services/FinanceService.js";
import { DashboardView } from "./views/DashboardView.js";
import { TransactionFormView } from "./views/TransactionFormView.js";
import { TransactionListView } from "./views/TransactionListView.js";
import { FilterView } from "./views/FilterView.js";

export class App {

  init() {
    const repository = new TransactionRepository();
    this.service = new FinanceService(repository);

    this.dashboardView = new DashboardView();
    this.formView = new TransactionFormView();
    this.listView = new TransactionListView();
    this.filterView = new FilterView();

    this.formView.onSubmit((formData) => {
      this.service.addTransaction(formData);
      this.refresh();
    });

    this.listView.onDelete((id) => {
      this.service.deleteTransaction(id);
      this.refresh();
    });

    this.filterView.onChange(() => this.refresh());

    this.refresh();
  }

  refresh() {
    const filters = this.filterView.getValues();
    const transactions = this.service.getFiltered(filters);
    const totals = this.service.getTotals();

    this.dashboardView.update(totals);
    this.listView.render(transactions);
  }
}
