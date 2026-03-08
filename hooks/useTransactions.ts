"use client"

import { useState, useEffect } from "react"
import { Transaction } from "@/lib/types"
import { getTransactions, saveTransactions } from "@/lib/storage"

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([])

  useEffect(() => {
    setTransactions(getTransactions())
  }, [])

  const addTransaction = (transaction: Transaction) => {
    const updated = [...transactions, transaction]
    setTransactions(updated)
    saveTransactions(updated)
  }

  return { transactions, addTransaction }
}