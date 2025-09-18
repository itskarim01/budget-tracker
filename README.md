# Nairacoin Budget Tracker

A modern, user-friendly web application for tracking your income, expenses, and balance. Built with React, Vite, and Tailwind CSS.

## Features

- **Add Transactions:** Log income and expenses with categories and amounts.
- **Dashboard:** View total income, expenses, and balance at a glance.
- **Hide/Show Amounts:** Toggle visibility of financial amounts for privacy, with preference saved.
- **Recent Transactions:** See a list of your most recent transactions and delete them if needed.
- **Persistent Data:** All transactions and preferences are saved in your browser (localStorage).
- **Responsive Design:** Works well on desktop and mobile devices.
- **Modal Form:** Add Transaction form appears as a centered modal with a dark overlay for focus.

## Tech Stack

- **React 19**
- **Vite** (for fast development)
- **Tailwind CSS** (utility-first styling)
- **FontAwesome** (icons)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run the app locally:**
   ```bash
   npm run dev
   ```
3. **Build for production:**
   ```bash
   npm run build
   ```

## Project Structure

- `src/App.jsx` — Main app layout and modal logic
- `src/components/Dashboard.jsx` — Summary of income, expenses, and balance
- `src/components/AddTransaction.jsx` — Modal form for adding transactions
- `src/components/Transactions.jsx` — List and delete transactions
- `src/context/budgetContext.jsx` — Context for global state and localStorage sync

## Customization
- Edit categories in `AddTransaction.jsx` as needed.
- Styling is handled with Tailwind CSS classes.

## License
This project is for educational and personal use.
