"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Transaction } from "@/lib/types"

interface Props {
  transactions: Transaction[]
}

export default function SummaryCards({ transactions }: Props) {

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = totalIncome - totalExpenses

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Total Income</CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-2xl font-bold text-green-500">
            ${totalIncome.toLocaleString()}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Total Expenses</CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-2xl font-bold text-red-500">
            ${totalExpenses.toLocaleString()}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Balance</CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-2xl font-bold">
            ${balance.toLocaleString()}
          </p>
        </CardContent>
      </Card>

    </div>
  )
}