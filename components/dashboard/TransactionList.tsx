"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge";
import { Transaction } from "@/lib/types";
import { formatCurrency } from "@/lib/format";

interface Props {
    transactions: Transaction[]
}

const categoryColors: Record<string, string> = {
    Food: "bg-orange-100 text-orange-700",
    Housing: "bg-blue-100 text-blue-700",
    Transport: "bg-purple-100 text-purple-700",
    Entertainment: "bg-pink-100 text-pink-700",
    Utilities: "bg-yellow-100 text-yellow-700",
    Income: "bg-green-100 text-green-700",
}

export default function TransactionList({ transactions }: Props) {

    return (
        <Card>

            <CardHeader>
                <CardTitle className="text-xl font-bold">Recent Transactions</CardTitle>
            </CardHeader>

            <CardContent>

                {transactions.length === 0 ? (
                    <p className="text-md text-muted-foreground">
                        No transactions yet
                    </p>
                ) : (
                    <div className="space-y-4">
                        {transactions.map((tx) => (
                            <div
                                key={tx.id}
                                className="flex flex-col sm:flex-row justify-between border-b pb-3 gap-2"
                            >
                                <div>
                                    <p className="font-bold capitalize">{tx.description}</p>
                                    <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                                        <Badge className={categoryColors[tx.category] || ""}>
                                            {tx.category}
                                        </Badge>
                                        <span>{tx.date}</span>
                                    </div>
                                </div>
                                <p
                                    className={`font-semibold ${tx.type === "income" ? "text-green-500" : "text-red-500"}`}
                                >
                                    {tx.type === "income" ? "+" : "-"}{formatCurrency(tx.amount)}
                                </p>
                            </div>
                        ))}
                    </div>
                )}

            </CardContent>

        </Card>
    )
}