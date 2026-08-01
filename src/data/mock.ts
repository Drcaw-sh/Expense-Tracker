import { Categories } from "../types/category";
import { Transactions } from "../types/transaction";

export const transactions: Transactions[] = [
    {
        id: 1,
        title: "cap",
        amount: 120000,
        type: "expense",
        category:"Transportation",
        wallet: "cash",
        date: "2025-07-01",
    },
    {
        id: 2,
        title: "pizza",
        amount: 390000,
        type: "expense",
        category: "Food",
        wallet: "credit",
        date: "2025-07-05",
    },
    {
        id: 3,
        title: "cap",
        amount: 4000,
        type: "expense",
        category: "Transportation",
        wallet: "cash",
        date: "2025-07-12"
    },
    {
        id: 4,
        title: "english class",
        amount: 3200000,
        type: "income",
        category: "Salary",
        wallet: "bank",
        date: "2025-07-25"
    }
]

export const mockCategories: Categories[] = [
    {
        id: 1,
        name: "Food"
    },
    {
        id: 2,
        name: "Transportation"
    },
    {
        id: 3,
        name: "Shopping"
    },
    {
        id: 4,
        name: "Bills"
    },
    {
        id: 5,
        name: "Salary"    
    }
]