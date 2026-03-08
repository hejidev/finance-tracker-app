"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { Transaction, Category } from "@/lib/types"

interface Props {
  addTransaction: (tx: Transaction) => void
}

export default function AddTransactionDialog({ addTransaction }: Props) {

  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [date, setDate] = useState("")
  const [category, setCategory] = useState<Category>("Food")
  const [loading, setLoading] = useState(false)

  const isFormValid = amount && description && date

  const handleSubmit = async () => {

    if (!isFormValid) return

    setLoading(true)

    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      amount: Number(amount),
      category,
      description,
      date,
      type: category === "Income" ? "income" : "expense",
    }

    addTransaction(newTransaction)

    // simulate saving
    await new Promise((res) => setTimeout(res, 500))

    toast.success("Transaction added successfully 🎉")

    setAmount("")
    setDescription("")
    setDate("")

    setLoading(false)
  }

  return (
    <Dialog>

      <DialogTrigger asChild>
        <Button>Add Transaction</Button>
      </DialogTrigger>

      <DialogContent>

        <DialogHeader>
          <DialogTitle>Add Transaction</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 w-full max-w-md mx-auto">
  <Input
    placeholder="Amount"
    type="number"
    value={amount}
    onChange={(e) => setAmount(e.target.value)}
    className="w-full"
  />
  <Input
    placeholder="Description"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    className="w-full"
  />
  <select
    className="w-full border p-2 rounded"
    value={category}
    onChange={(e) => setCategory(e.target.value as Category)}
  >
    <option>Food</option>
    <option>Housing</option>
    <option>Transport</option>
    <option>Entertainment</option>
    <option>Utilities</option>
    <option>Income</option>
  </select>
  <Input
    type="date"
    value={date}
    onChange={(e) => setDate(e.target.value)}
    className="w-full"
  />
  <Button
    className="w-full"
    onClick={handleSubmit}
    disabled={!isFormValid || loading}
  >
    {loading ? "Saving..." : "Save Transaction"}
  </Button>
</div>

      </DialogContent>

    </Dialog>
  )
}