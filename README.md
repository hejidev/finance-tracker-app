# Personal Finance Tracker

## Overview

A personal finance tracker that allows users to manage income and expenses, visualize spending categories, and track their monthly budget. The application provides a simple dashboard for understanding financial activity at a glance.


## Features

* Add and manage transactions
* Track income and expenses
* View financial summaries (income, expenses, balance)
* Visualize spending by category using charts
* Monitor monthly budget progress
* Persistent data storage using LocalStorage


## Tech Stack

* **Next.js (App Router)**
* **TypeScript**
* **Tailwind CSS**
* **shadcn/ui**
* **Recharts**
* **LocalStorage**


## Design Choices

The application uses a **dashboard layout** consisting of summary cards, charts, and transaction lists.
This layout helps users quickly understand their financial activity and spending patterns.

Key design decisions include:

* Summary cards for quick financial insights
* Category charts for spending visualization
* A transaction list for detailed tracking
* A budget progress bar for monitoring monthly limits


## Challenges

One challenge was structuring the transaction data so it could power multiple components (summary cards, charts, and budget progress) while keeping the state simple. I solved this by storing transactions in a single array and deriving calculated values from it.

Another challenge was ensuring a smooth user experience when adding transactions, which I improved with form validation, loading states, and toast notifications.


## Time Spent

Approximately 6–8 hours total including:
- Project setup
- UI design and layout
- Transaction logic and localStorage
- Charts and visualization
- Polishing UI and README

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

## Improvements With More Time

If more time were available, the following features would improve the project:

* User authentication
* Cloud database integration (e.g., PostgreSQL or Firebase)
* Recurring transactions
* Dark/light theme toggle
* Budget customization per category
* Transaction editing and deletion

## Author

Built as part of a frontend development assessment.
