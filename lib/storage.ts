import { Transaction } from "./types"

const STORAGE_KEY = "finance_transactions"

export const getTransactions = (): Transaction[] => {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

export const saveTransactions = (transactions: Transaction[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
}