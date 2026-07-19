import React, { useState } from 'react'
import TransactionForm from '../components/transaction/TransactionForm';
import TransactionList from '../components/transaction/TransactionList';
import styles from "./Transaction.module.scss"
import { useExpense } from '../context/ExpenseContext';
import { useCategory } from '../context/CategoryContext';

const Transactions = () => {

    const { transactions } = useExpense();
    const { categories, setCategories } = useCategory();

    const [selectedCat, setSelectedCat] = useState("all");
    const [ search, setSearch ] = useState("");

    const filteredTransactions = transactions.filter((item) => {

        const categoryMatch = selectedCat === "all" ||
        item.category === selectedCat;

        const searchMAtch = item.title.toLowerCase().includes(search.toLowerCase())

        return categoryMatch && searchMAtch
    })

  return (
    <div className={styles.transactionPage}>
        <div className={styles.headerCon}>
            <h2 className={styles.header}>Add Transaction</h2>
            <div className={styles.searchbar}>

                <select 
                value={selectedCat}
                onChange={(e) => setSelectedCat(e.target.value)}>

                    <option value="all">All</option>

                    {categories.map(cat => (
                        <option key={cat.id}
                        value={cat.name}>
                            {cat.name}
                        </option>
                    ))}

                </select>

                <input type='text' 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder='Search title...'/>
            </div>
        </div>
        <main>
            <div>
                <TransactionForm />  
                <div className={styles.listContainer}>
                    <TransactionList transactions={filteredTransactions}/>
                </div>               
            </div>
        </main>
    </div>
  )
}

export default Transactions