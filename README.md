# Personal Finance Tracker

A clean, dashboard-style personal finance tracker built with vanilla HTML, CSS, and JavaScript. Track your income and expenses, monitor your balance, and filter transactions — all saved locally in your browser.

## Features

- Add income and expense transactions
- Real-time dashboard showing total income, total expenses, and current balance
- Color-coded entries — green for income, red for expenses
- Filter transactions by type and category
- Optional notes on each transaction
- Confirmation prompt before deleting
- Data persists in localStorage — survives page refreshes
- Fully responsive — works on mobile and desktop

## How to Use

1. Fill out the form with an amount, type, category, and date
2. Hit **Add Transaction** — it appears in the list instantly
3. Dashboard totals update automatically
4. Use the filters above the list to narrow down entries
5. Hit **Delete** on any transaction to remove it

## File Structure

```
trr-code.github.io/
├── index.html                          # App structure and layout
├── styles/
│   └── main.css                        # All styling and responsive design
├── scripts/
│   ├── main.js                         # Entry point — boots the app (STEP 1)
│   ├── App.js                          # Orchestrator — wires layers together
│   ├── models/
│   │   └── Transaction.js              # Transaction class — data + behavior
│   ├── repositories/
│   │   └── TransactionRepository.js    # localStorage read/write layer
│   ├── services/
│   │   └── FinanceService.js           # Business logic (filter, sort, totals)
│   └── views/
│       ├── DashboardView.js            # Income / expense / balance cards
│       ├── TransactionFormView.js      # Add-transaction form
│       ├── FilterView.js               # Type and category filters
│       └── TransactionListView.js      # Transaction list + delete buttons
└── README.md
```

## Architecture

The app is organized into four layers:

| Layer | File(s) | Responsibility |
|-------|---------|----------------|
| **Model** | `models/Transaction.js` | What a transaction is and how it behaves |
| **Repository** | `repositories/TransactionRepository.js` | Reading and writing to localStorage |
| **Service** | `services/FinanceService.js` | Filtering, sorting, totals — no DOM |
| **Views** | `views/*.js` | Display data and capture user input |
| **App** | `App.js` | Connects all layers together |

## Technologies Used

- HTML5
- CSS3 (Grid, Flexbox, transitions)
- Vanilla JavaScript (ES6 classes, ES modules, localStorage)

## Live Demo

[trr-code.github.io](https://trr-code.github.io)
