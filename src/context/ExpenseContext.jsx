import { createContext, useState, useContext, useEffect } from "react";
import { transactions as mockTransactions } from "../data/mock";
import { mockCategories } from "../data/mock";

const ExpenseContext = createContext();

export const ExpenseProvider = ({children}) => {

    const [transactions, setTransactions] = useState(() => {
        const saved = localStorage.getItem("transactions");

        try {
            return saved ? JSON.parse(saved) : mockTransactions;
        } catch (error) {
            return mockTransactions;
        }    

    });

    useEffect(() => {
        localStorage.setItem(
            "transactions", JSON.stringify(transactions)
        );
    }, [transactions])

    const income = transactions.filter(t => t.type === "income")
    .reduce((sum,t) => sum + Number(t.amount), 0);

    const expense = transactions.filter(t => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

    const balance = income - expense;

    const transactionCount = transactions.length;

    const pieData = transactions.filter(t => t.type === "expense")
    .reduce((acc, curr) => {
        const existing = acc.find(
            item => item.name === curr.category
        )

        if(existing) {
            existing.value += Number(curr.amount);
        } else {
            acc.push({
                name: curr.category,
                value: Number(curr.amount),
            })
        }
        return acc;
    }, [])
    

    const lineData = transactions.reduce((acc, transaction) => {
        const existing = acc.find(
            item => item.date === transaction.date
        );

        if(existing) {
            if(transaction.type === "income") {
                existing.income += Number(transaction.amount);
            } else {
                existing.expense += Number(transaction.amount);
            }
        } else {
            acc.push({
                date: transaction.date,
                income: transaction.type === "income" ?
                Number(transaction.amount) : 0,
                expense: transaction.type === "expense" ?
                Number(transaction.amount) : 0,
            });
        }
        return acc;
    }, []); 

    const addTransaction = (newTransaction) => {

        const addId = {
            ...newTransaction,
            id: Date.now()
        }

        setTransactions(prev => [
            addId, ...prev]);
    };

    const deleteTransaction = (id) => {
        setTransactions((prev) => prev.filter((t) => t.id !== id))
    }

    return (
        <ExpenseContext.Provider
        value={{
            transactions,
            setTransactions,
            addTransaction,
            income,
            expense,
            balance,
            pieData,
            lineData,
            transactionCount,
            deleteTransaction
        }}
    >
        {children}
    </ExpenseContext.Provider>    
    )
};

export const useExpense = () => {
    return useContext(ExpenseContext);
}