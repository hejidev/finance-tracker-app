import { Progress } from "@/components/ui/progress"
import { Transaction } from "@/lib/types"

interface Props {
  transactions: Transaction[]
}

export default function BudgetProgress({ transactions }: Props) {

  const budget = 100000

  const spent = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0)

  const percent = (spent / budget) * 100

  return (
    <div className="space-y-2">

      <h3 className="font-semibold">
        Monthly Budget
      </h3>

      <Progress value={percent} />

      <p className="text-sm text-muted-foreground">
        ${spent.toLocaleString()} spent of ${budget.toLocaleString()}
      </p>

    </div>
  )
}