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
├── index.html            # App structure and layout
├── styles/
│   └── main.css          # All styling and responsive design
├── scripts/
│   ├── transaction.js    # Transaction class blueprint
│   ├── storage.js        # localStorage read/write logic
│   └── app.js            # Main application logic
└── README.md
```

## Technologies Used

- HTML5
- CSS3 (Grid, Flexbox, transitions)
- Vanilla JavaScript (ES6 classes, localStorage)

## Live Demo

[trr-code.github.io](https://trr-code.github.io)