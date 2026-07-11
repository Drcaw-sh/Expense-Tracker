import React, { useState } from 'react'
import TransactionForm from '../components/transaction/TransactionForm';
import TransactionList from '../components/transaction/TransactionList';
import styles from "./Transaction.module.scss"
import { useExpense } from '../context/ExpenseContext';

const Transactions = () => {

    const { transactions } = useExpense();

  return (
    <div>
        <header className={styles.header}>
            <h4>Add Transaction</h4>
        </header>
        <main>
            <div>
                <TransactionForm />  
                <div className={styles.listContainer}>
                    <TransactionList transactions={transactions}/>
                </div>               
            </div>
        </main>
    </div>
  )
}

export default Transactions