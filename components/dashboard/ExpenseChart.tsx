"use client"

import { PieChart, Pie, Cell, Tooltip } from "recharts"
import { Transaction } from "@/lib/types"

interface Props {
  transactions: Transaction[]
}

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042"]

export default function ExpenseChart({ transactions }: Props) {

  const categoryTotals: Record<string, number> = {}

  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount
    })

  const data = Object.entries(categoryTotals).map(
    ([name, value]) => ({ name, value })
  )

  if (!data.length) {
    return (
      <p className="text-center text-muted-foreground">
        No expense data yet
      </p>
    )
  }

  return (
    <div className="flex justify-center w-full overflow-x-auto">
  <PieChart
    width={Math.min(400, window.innerWidth * 0.9)}
    height={Math.min(400, window.innerWidth * 0.9)}
  >
    <Pie data={data} dataKey="value" outerRadius={120} label>
      {data.map((_, index) => (
        <Cell key={index} fill={COLORS[index % COLORS.length]} />
      ))}
    </Pie>
    <Tooltip />
  </PieChart>
</div>
  )
}