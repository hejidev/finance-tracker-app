import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-linear-to-b from-slate-100 to-slate-200">

      <div className="text-center space-y-6">

        <h1 className="text-4xl font-bold">
          FinanceFlow
        </h1>

        <p className="text-muted-foreground max-w-md">
          Track your income and expenses, stay within your budget,
          and visualize where your money goes every month.
        </p>

        <Link href="/dashboard">
          <Button size="lg">
            Open Dashboard
          </Button>
        </Link>

      </div>

    </main>
  )
}