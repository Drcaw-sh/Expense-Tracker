export type Transactions = {
    id: number
    title: string
    amount: number
    type: "expense" | "income"
    category: string
    wallet: string
    date: string
}