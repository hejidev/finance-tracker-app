export type Category =
  | "Housing"
  | "Food"
  | "Transport"
  | "Entertainment"
  | "Utilities"
  | "Income"

export interface Transaction {
  id: string
  amount: number
  category: Category
  description: string
  date: string
  type: "income" | "expense"
}