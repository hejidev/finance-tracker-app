"use client"

import { useState, useEffect } from "react";
import SummaryCards from "@/components/dashboard/SummaryCards";
import ExpenseChart from "@/components/dashboard/ExpenseChart";
import TransactionList from "@/components/dashboard/TransactionList";
import AddTransactionDialog from "@/components/transaction/AddTransactionDialog";
import BudgetProgress from "@/components/dashboard/BudgetProgress";
import { Transaction } from "@/lib/types";
import { getTransactions, saveTransactions } from "@/lib/storage";

export default function DashboardPage() {

  const [transactions, setTransactions] = useState<Transaction[]>([])

  useEffect(() => {
    setTransactions(getTransactions())
  }, [])

  const addTransaction = (transaction: Transaction) => {
    const updated = [...transactions, transaction]
    setTransactions(updated)
    saveTransactions(updated)
  }

  return (
    <div className="p-4 sm:p-8 space-y-8 max-w-screen-xl mx-auto">
  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
    <h1 className="text-2xl sm:text-3xl font-bold">Finance Dashboard</h1>
    <AddTransactionDialog addTransaction={addTransaction} />
  </div>

  <SummaryCards transactions={transactions} />
  <BudgetProgress transactions={transactions} />
  <ExpenseChart transactions={transactions} />
  <TransactionList transactions={transactions} />
</div>
  )
}